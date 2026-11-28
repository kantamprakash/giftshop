#!/usr/bin/env bash
# Run on the VPS from /opt/giftshop. Builds the image, imports it into k3s, applies.
set -euo pipefail
cd "$(dirname "$0")"
TAG=$(date +%Y%m%d-%H%M%S)
docker build -t "giftshop-code-server:$TAG" .
docker save "giftshop-code-server:$TAG" | k3s ctr images import -
kubectl apply -f code-server.yaml --dry-run=client >/dev/null   # validate
# Password: generated once, kept only on the VPS
umask 077
[ -f /root/code-server-password ] || openssl rand -base64 24 | tr -d "/+=" > /root/code-server-password
# --from-literal, not --from-file: the file ends with a newline, which would become part of the password
kubectl -n dev create secret generic code-server --from-literal=password="$(cat /root/code-server-password)" \
  --dry-run=client -o yaml | kubectl apply -f -
sed "s#image: giftshop-code-server\$#image: giftshop-code-server:$TAG#" code-server.yaml | kubectl apply -f -
kubectl -n dev rollout status deploy/code-server --timeout=5m
echo "Deployed giftshop-code-server:$TAG"
