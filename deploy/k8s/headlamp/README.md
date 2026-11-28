# Headlamp: web dashboard for the k3s cluster

Shows namespaces, deployments, pods, logs, events and resource use. It's private: port
30466 only answers on the VPS's localhost, so you reach it through an SSH tunnel.

## Open it (from your Mac)

```bash
ssh -N -L 4466:127.0.0.1:30466 root@189.72.181.68
```

Leave that running and open http://localhost:4466. Press Ctrl+C to close the tunnel.

## Log in

Headlamp asks for a token. Copy the read-only one to your clipboard:

```bash
ssh root@189.72.181.68 'kubectl -n headlamp get secret viewer-token -o jsonpath={.data.token} | base64 -d' | pbcopy
```

The `viewer` account can see everything except Secrets. It can't change, delete or exec
into anything. For admin actions, use `kubectl` on the VPS.

## Install / remove

```bash
kubectl apply -f deploy/k8s/headlamp/headlamp.yaml    # install (k3s runs the Helm chart)
kubectl delete -f deploy/k8s/headlamp/headlamp.yaml   # remove
```
