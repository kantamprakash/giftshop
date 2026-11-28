# code-server: VS Code in the browser (phone-friendly)

https://code.tekworld.tech, a pod in k3s namespace `dev`:
Caddy (TLS) → Traefik NodePort 30080 → Ingress → Service → Pod.

The image adds **Java 21, Node 24, git and the GitHub CLI** to code-server 4.146, so you can
build and test giftshop from the editor. The home folder (`/home/coder`, 20Gi volume) keeps
settings, extensions and `~/projects/giftshop` across restarts.

The editor can't reach Docker, the host or the Kubernetes API. To deploy to the live site,
push to GitHub and run the deploy script on the VPS as usual.

## Log in

Get the password (it's generated once and kept only on the VPS):

```bash
ssh root@189.72.181.68 cat /root/code-server-password
```

On a phone: open the site in Chrome/Safari and use **Add to Home Screen**. It then opens
full-screen like an app. Landscape plus a Bluetooth keyboard works best for real coding.

## First time in the terminal

```bash
cd ~/projects/giftshop
gh auth login        # GitHub → HTTPS → "Login with a web browser", enter the code on your phone
git config --global user.name "Prakash"
git config --global user.email "<your email>"
```

## Change the password

```bash
openssl rand -base64 24 | tr -d "/+=" > /root/code-server-password   # or write your own
/opt/giftshop/deploy/code-server/deploy.sh                              # reapplies the Secret
kubectl -n dev rollout restart deploy/code-server
```

## Update / remove

- Update code-server: bump the `FROM` tag in `Dockerfile`, then run `deploy.sh` on the VPS.
- Stop it when you don't need it: `kubectl -n dev scale deploy/code-server --replicas=0`
  (`--replicas=1` to start again). The home volume stays.
- Remove: `kubectl delete -f code-server.yaml` (this **deletes** the home volume too), then
  remove the `code.tekworld.tech` block from the Caddyfile.
