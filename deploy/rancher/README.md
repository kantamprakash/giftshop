# Rancher: web console for the k3s cluster

https://k8s.tekworld.tech, set up on 2026-11-28.

Rancher **v2.15.3** runs as a single Docker container, `rancher`, next to the cluster, not
inside it. The current stable Rancher doesn't support k3s v1.37 in-cluster. The k3s cluster is
*imported* as `vps-k3s`; its agent (`cattle-cluster-agent`, namespace `cattle-system`) dials out
to Rancher. Caddy terminates TLS (Let's Encrypt) and proxies to `rancher:80` on the
`playwrightlabs-cert_default` network.

## Log in

Username `admin`. Get the first-time password on the VPS:

```bash
ssh root@189.72.181.68 cat /root/rancher-admin-password
```

On first login Rancher asks you to set a new password. Pick a strong one: this page is public.
Then open **vps-k3s → Workloads** to see the `giftshop` deployments and pods. Ignore the `local`
cluster; it's Rancher's own internal one.

## How it was installed

```bash
docker run -d --name rancher --restart=unless-stopped --privileged \
  --network playwrightlabs-cert_default --network-alias rancher \
  -v rancher-data:/var/lib/rancher \
  -e CATTLE_BOOTSTRAP_PASSWORD="$(cat /root/rancher-admin-password)" \
  rancher/rancher:v2.15.3 --no-cacerts
```

Caddyfile block (reload via `/config/Caddyfile.live`, see the giftshop deploy notes):

```
k8s.tekworld.tech {
	encode zstd gzip
	header {
		Strict-Transport-Security "max-age=31536000"
		-Server
	}
	reverse_proxy rancher:80
}
```

Then `python3 import_cluster.py` on the VPS. It sets `server-url`, creates cluster `vps-k3s`
and applies the agent manifest. Rancher setting **agent-tls-mode = system-store** is required:
the default `strict` mode wants Rancher's own CA, and the agent crash-loops on a Let's Encrypt
certificate.

## Upgrade / remove

- Upgrade: `docker pull rancher/rancher:<new>`, `docker rm -f rancher`, rerun `docker run`
  with the new tag. Data lives in the `rancher-data` volume.
- Remove: delete cluster `vps-k3s` in the Rancher UI (this cleans up the agent), then
  `docker rm -f rancher && docker volume rm rancher-data`, and remove the Caddy block.
