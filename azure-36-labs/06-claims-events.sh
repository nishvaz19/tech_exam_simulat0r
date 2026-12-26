# --- Build
az group create -n rg-p06 -l $LOC
az storage account create -n p06st$SUFFIX -g rg-p06 -l $LOC --sku Standard_LRS --allow-blob-public-access false
az storage container create --account-name p06st$SUFFIX -n claims
az functionapp create -g rg-p06 -n fn-p06-$SUFFIX --storage-account p06st$SUFFIX \
  --flexconsumption-location $LOC --runtime python --runtime-version 3.12
(cd p06-func && func azure functionapp publish fn-p06-$SUFFIX --python)
SID=$(az storage account show -n p06st$SUFFIX -g rg-p06 --query id -o tsv)
FID=$(az functionapp show -n fn-p06-$SUFFIX -g rg-p06 --query id -o tsv)
az eventgrid event-subscription create -n claims-in --source-resource-id $SID \
  --endpoint-type azurefunction --endpoint $FID/functions/claim_received \
  --included-event-types Microsoft.Storage.BlobCreated \
  --subject-begins-with /blobServices/default/containers/claims/
# --- Test: upload, then in Application Insights, Logs, run: traces | where message has "Claim received"
echo "policy 991, windscreen" > claim.txt
az storage blob upload --account-name p06st$SUFFIX -c claims -n claim.txt -f claim.txt --overwrite
# --- Clean up
az group delete -n rg-p06 --yes --no-wait
