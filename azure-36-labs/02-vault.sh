# --- Build
az group create -n rg-p02 -l $LOC
az keyvault create -n kv-p02-$SUFFIX -g rg-p02 -l $LOC --enable-rbac-authorization true
KV=$(az keyvault show -n kv-p02-$SUFFIX --query id -o tsv)
az role assignment create --assignee $ME --role "Key Vault Secrets Officer" --scope $KV
sleep 60
az keyvault secret set --vault-name kv-p02-$SUFFIX -n PaymentKey --value "demo-not-real"
az appservice plan create -n plan-p02 -g rg-p02 --sku F1 --is-linux
az webapp create -n app-p02-$SUFFIX -g rg-p02 -p plan-p02 --runtime "PYTHON:3.12"
APPID=$(az webapp identity assign -n app-p02-$SUFFIX -g rg-p02 --query principalId -o tsv)
sleep 30
az role assignment create --assignee-object-id $APPID --assignee-principal-type ServicePrincipal \
  --role "Key Vault Secrets User" --scope $KV
az webapp config appsettings set -n app-p02-$SUFFIX -g rg-p02 \
  --settings "PAYMENT_KEY=@Microsoft.KeyVault(VaultName=kv-p02-$SUFFIX;SecretName=PaymentKey)"
# --- Test: portal, web app, Environment variables: PAYMENT_KEY source must resolve
az role assignment list --scope $KV --query "[].{who:principalName,role:roleDefinitionName}" -o table
# --- Clean up
az group delete -n rg-p02 --yes --no-wait
