import json, ssl, subprocess, time, urllib.request
BASE = "https://k8s.tekworld.tech"
PW = open("/root/rancher-admin-password").read().strip()

def call(method, path, body=None, token=None):
    req = urllib.request.Request(BASE + path, method=method,
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Content-Type": "application/json", **({"Authorization": "Bearer " + token} if token else {})})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read() or b"{}")

tok = call("POST", "/v3-public/localProviders/local?action=login",
           {"username": "admin", "password": PW, "responseType": "json"})["token"]
call("PUT", "/v3/settings/server-url", {"value": BASE}, tok)
print("server-url set")

existing = [c for c in call("GET", "/v3/clusters?name=vps-k3s", token=tok)["data"]]
cid = existing[0]["id"] if existing else call("POST", "/v3/clusters",
        {"type": "cluster", "name": "vps-k3s", "description": "k3s on the Hostinger VPS"}, tok)["id"]
print("cluster id", cid)

try:
    call("POST", f"/v3/clusters/{cid}/clusterregistrationtokens", {"type": "clusterRegistrationToken", "clusterId": cid}, tok)
except Exception as e:
    print("token create skipped:", e)
url = None
for _ in range(20):
    toks = call("GET", f"/v3/clusters/{cid}/clusterregistrationtokens", token=tok)["data"]
    url = next((t.get("manifestUrl") for t in toks if t.get("manifestUrl")), None)
    if url: break
    time.sleep(3)
manifest = urllib.request.urlopen(url, timeout=30).read()
out = subprocess.run(["kubectl", "apply", "-f", "-"], input=manifest, capture_output=True)
print(out.stdout.decode()[-600:], out.stderr.decode()[-600:])
