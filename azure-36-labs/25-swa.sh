# --- Build (Free plan; Static Web Apps is offered in a few regions only)
export SWALOC="${SWALOC:-eastus2}"
az group create -n rg-p25 -l $SWALOC
az staticwebapp create -n swa-p25-$SUFFIX -g rg-p25 -l $SWALOC --sku Free
# lower case, so run.sh does not save the deployment token
token=$(az staticwebapp secrets list -n swa-p25-$SUFFIX -g rg-p25 --query properties.apiKey -o tsv)
npx -y @azure/static-web-apps-cli@2.0.10 deploy p25-swa/site --api-location p25-swa/api \
  --api-language node --api-version 22 --deployment-token "$token" --env production
export SITE=https://$(az staticwebapp show -n swa-p25-$SUFFIX -g rg-p25 --query defaultHostname -o tsv)
# --- Test: the page loads, the API answers with a price, and security headers are present
sleep 60
curl -s $SITE | head -5
curl -s $SITE/api/hello; echo
curl -sI $SITE | grep -iE "x-content-type-options|content-security-policy"
# --- Clean up
az group delete -n rg-p25 --yes --no-wait
