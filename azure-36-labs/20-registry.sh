# --- Build (free trials cannot use az acr build, so we import a ready image)
az group create -n rg-p20 -l $LOC
az acr create -g rg-p20 -n acrp20$SUFFIX --sku Basic --admin-enabled false
az acr import -n acrp20$SUFFIX --source mcr.microsoft.com/k8se/quickstart:latest --image quotes:v1
az identity create -g rg-p20 -n id-pull
UID_=$(az identity show -g rg-p20 -n id-pull --query id -o tsv)
PID=$(az identity show -g rg-p20 -n id-pull --query principalId -o tsv)
ACR=$(az acr show -n acrp20$SUFFIX --query id -o tsv)
sleep 30
az role assignment create --assignee-object-id $PID --assignee-principal-type ServicePrincipal \
  --role AcrPull --scope $ACR
sleep 60
az containerapp env create -g rg-p20 -n env-p20 -l $LOC
az containerapp create -g rg-p20 -n quotes --environment env-p20 \
  --image acrp20$SUFFIX.azurecr.io/quotes:v1 --user-assigned $UID_ \
  --registry-server acrp20$SUFFIX.azurecr.io --registry-identity $UID_ \
  --ingress external --target-port 80 --min-replicas 0 --max-replicas 2
# --- Test: the page answers 200, and the registry has no password user
curl -s -o /dev/null -w "%{http_code}\n" https://$(az containerapp show -g rg-p20 -n quotes --query properties.configuration.ingress.fqdn -o tsv)
az acr show -n acrp20$SUFFIX --query adminUserEnabled
# --- Clean up
az group delete -n rg-p20 --yes --no-wait
