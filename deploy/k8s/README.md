# Running giftshop on Kubernetes (k3s on the Hostinger VPS)

The other sites on this VPS stay on Docker behind the shared Caddy. Only giftshop moves
into a single-node k3s cluster. Caddy keeps TLS and forwards `gifts.tekworld.tech` to
Traefik (the k3s ingress controller) on NodePort 30080.

```
internet ─► Caddy (Docker, :443, TLS) ─► Traefik NodePort :30080 ─► Ingress "giftshop"
                                                                 ├─ /api/* ─► Service backend ─► Pod backend ─► PVC uploads
                                                                 └─ /*     ─► Service frontend ─► Pods frontend ×2
                                            Service db ─► StatefulSet db-0 ─► PVC data-db-0
```

Everything lives in namespace `giftshop`.

| File | What it creates |
|---|---|
| namespace.yaml | Namespace `giftshop` |
| configmap.yaml | Non-secret settings (DB URL, storage dir, backend URL) |
| postgres.yaml | StatefulSet `db` + Service `db` + 5Gi volume |
| backend.yaml | Deployment `backend` (1 replica) + Service + 5Gi uploads volume |
| frontend.yaml | Deployment `frontend` (2 replicas) + Service |
| ingress.yaml | Ingress routing `/api` and `/` |
| traefik-nodeport.yaml | Makes Traefik use NodePort 30080 instead of ports 80/443 |
| build-and-deploy.sh | Build images, import into k3s, apply everything |

Secrets come from `/opt/giftshop/.env` (Secret `giftshop-env`), never from git.

## 1. Install k3s (once)

Done on 2026-11-28 (k3s v1.37.2 on Ubuntu 26.04). To redo it from scratch:

```bash
# ufw denies routed traffic by default: allow pod/service networks, and Caddy -> Traefik
ufw allow from 10.42.0.0/16 to any comment "k3s pods"
ufw allow from 10.43.0.0/16 to any comment "k3s services"
ufw allow from 172.18.0.0/16 to any port 30080 proto tcp comment "caddy to traefik"

# servicelb would try to grab host ports 80/443 from Caddy: turn it off
mkdir -p /etc/rancher/k3s /var/lib/rancher/k3s/server/manifests
printf "disable:\n  - servicelb\n" > /etc/rancher/k3s/config.yaml
cp /opt/giftshop/deploy/k8s/traefik-nodeport.yaml /var/lib/rancher/k3s/server/manifests/

# NodePorts answer only on localhost and the Docker gateway Caddy uses, never the public IP
curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC="server --kube-proxy-arg=nodeport-addresses=127.0.0.0/8,172.18.0.1/32" sh -
kubectl get nodes                        # STATUS Ready
kubectl -n kube-system get svc traefik   # TYPE NodePort, 80:30080
```

**AppArmor gotcha:** on Ubuntu 26.04, containerd's AppArmor profile blocks signals
between processes inside a container. Postgres can't start under it, so `postgres.yaml`
sets `appArmorProfile: Unconfined` on the db pod only. If another image hangs or logs
`Permission denied` on signals, check `dmesg | grep DENIED`.

## 2. Deploy

```bash
cd /opt/giftshop            # rsync the repo here as before
./deploy/k8s/build-and-deploy.sh
kubectl -n giftshop get pods
```

Test it before switching traffic:

```bash
curl -s -H 'Host: gifts.tekworld.tech' http://127.0.0.1:30080/api/kits | head -c 200
```

## 3. Move data from the Docker stack

The k8s database starts empty (Flyway only adds the seed catalog). Copy the live data:

```bash
cd /opt/giftshop
docker compose exec -T db pg_dump -U giftshop -Fc giftshop > /root/giftshop.dump
docker compose cp backend:/data/uploads /root/uploads

kubectl -n giftshop scale deploy/backend --replicas=0
kubectl -n giftshop exec -i db-0 -- pg_restore -U giftshop -d giftshop --clean --if-exists < /root/giftshop.dump
kubectl -n giftshop scale deploy/backend --replicas=1
kubectl -n giftshop rollout status deploy/backend
POD=$(kubectl -n giftshop get pod -l app=backend -o name | head -1)
kubectl -n giftshop cp /root/uploads/. "${POD#pod/}":/data/uploads
```

## 4. Switch Caddy to the cluster

Find the host address as seen from the Caddy container:

```bash
docker network inspect playwrightlabs-cert_default -f '{{(index .IPAM.Config 0).Gateway}}'
```

In `/opt/playwrightlabs/playwrightlabs-cert-deploy/Caddyfile`, replace the two `handle`
blocks of `gifts.tekworld.tech` with one line (use the gateway IP you got):

```
	reverse_proxy 172.18.0.1:30080
```

Reload **without** using the stale bind-mounted file:

```bash
docker cp /opt/playwrightlabs/playwrightlabs-cert-deploy/Caddyfile playwrightlabs-cert-caddy-1:/config/Caddyfile.live
docker exec playwrightlabs-cert-caddy-1 caddy validate --config /config/Caddyfile.live
docker exec playwrightlabs-cert-caddy-1 caddy reload   --config /config/Caddyfile.live
```

Then curl all four sites (certify, maths, trade, gifts). When gifts works from the cluster,
stop the old stack with `cd /opt/giftshop && docker compose stop`. That keeps its containers
and volumes for rollback. Run `docker compose down -v` once you're sure.

Rollback: copy the `Caddyfile.bak-*` next to the Caddyfile back into place, then
`docker compose start` and reload Caddy as above.

## Day-to-day

| Task | Command |
|---|---|
| Release new code | `./deploy/k8s/build-and-deploy.sh` |
| See pods | `kubectl -n giftshop get pods -o wide` |
| Logs | `kubectl -n giftshop logs deploy/backend -f` |
| Changed `.env` | rerun the script, then `kubectl -n giftshop rollout restart deploy/backend` |
| Roll back a release | `kubectl -n giftshop rollout undo deploy/frontend` |
| DB shell | `kubectl -n giftshop exec -it db-0 -- psql -U giftshop` |
| Clean old images | `k3s crictl rmi --prune` |
