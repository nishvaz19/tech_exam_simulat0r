# --- Build
az extension add -n containerapp --upgrade
az group create -n rg-p09 -l $LOC
az containerapp env create -g rg-p09 -n env-p09 -l $LOC
az containerapp create -g rg-p09 -n quotes --environment env-p09 \
  --image mcr.microsoft.com/k8se/quickstart:latest --ingress external --target-port 80 \
  --revisions-mode multiple --revision-suffix v1 --min-replicas 0 --max-replicas 5 \
  --scale-rule-name web --scale-rule-type http --scale-rule-http-concurrency 10
az containerapp update -g rg-p09 -n quotes --revision-suffix v2 --set-env-vars RELEASE=2
az containerapp ingress traffic set -g rg-p09 -n quotes --revision-weight quotes--v1=90 quotes--v2=10
# --- Test: send load, watch replicas rise, then fall to zero after a few quiet minutes
URL=https://$(az containerapp show -g rg-p09 -n quotes --query properties.configuration.ingress.fqdn -o tsv)
for i in $(seq 300); do curl -s -o /dev/null $URL & done; wait
az containerapp replica list -g rg-p09 -n quotes --revision quotes--v1 -o table
# --- Clean up
az group delete -n rg-p09 --yes --no-wait
