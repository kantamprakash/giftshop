#!/usr/bin/env bash
# Run on the VPS from /opt/giftshop. Builds both images with Docker, imports them into
# k3s's containerd (no registry needed), then applies the manifests with the new tag.
set -euo pipefail
cd "$(dirname "$0")/../.."

SITE_URL=$(grep -E '^SITE_URL=' .env | cut -d= -f2-)
TAG=$(date +%Y%m%d-%H%M%S)

docker build -t "giftshop-backend:$TAG" backend
docker build -t "giftshop-frontend:$TAG" --build-arg "NEXT_PUBLIC_SITE_URL=$SITE_URL" frontend

for img in giftshop-backend giftshop-frontend; do
  docker save "$img:$TAG" | k3s ctr images import -
done

sed -i -E "s/^(    newTag: ).*/\1$TAG/" deploy/k8s/kustomization.yaml

kubectl apply -f deploy/k8s/namespace.yaml
kubectl -n giftshop create secret generic giftshop-env --from-env-file=.env \
  --dry-run=client -o yaml | kubectl apply -f -
kubectl apply -k deploy/k8s

kubectl -n giftshop rollout status statefulset/db --timeout=3m
kubectl -n giftshop rollout status deploy/backend --timeout=5m
kubectl -n giftshop rollout status deploy/frontend --timeout=3m
echo "Deployed tag $TAG"
