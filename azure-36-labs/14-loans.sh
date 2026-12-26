# --- Build (run from the folder that contains p14-func)
az group create -n rg-p14 -l $LOC
az storage account create -n p14st$SUFFIX -g rg-p14 -l $LOC --sku Standard_LRS
az functionapp create -g rg-p14 -n fn-p14-$SUFFIX --storage-account p14st$SUFFIX \
  --flexconsumption-location $LOC --runtime python --runtime-version 3.12
sleep 60
(cd p14-func && func azure functionapp publish fn-p14-$SUFFIX --python)
KEY=$(az functionapp keys list -g rg-p14 -n fn-p14-$SUFFIX --query functionKeys.default -o tsv)
# --- Test: the loan waits as Running, then completes after you approve it
curl -s -X POST "https://fn-p14-$SUFFIX.azurewebsites.net/api/loans?code=$KEY" \
  -H "Content-Type: application/json" -d '{"amount": 25000}' > run.json
STATUS=$(jq -r .statusQueryGetUri run.json)
RAISE=$(jq -r .sendEventPostUri run.json | sed 's/{eventName}/decision/')
sleep 20; curl -s "$STATUS" | jq .runtimeStatus
curl -s -X POST "$RAISE" -H "Content-Type: application/json" -d '"approved by manager"'
sleep 20; curl -s "$STATUS" | jq '{runtimeStatus, output}'
# --- Clean up
az group delete -n rg-p14 --yes --no-wait
