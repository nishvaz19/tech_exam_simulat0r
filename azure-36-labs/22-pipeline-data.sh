# --- Build (run from the folder that contains p22-adf)
az extension add -n datafactory --upgrade
az group create -n rg-p22 -l $LOC
az storage account create -n p22st$SUFFIX -g rg-p22 -l $LOC --sku Standard_LRS --hns true
KEY=$(az storage account keys list -g rg-p22 -n p22st$SUFFIX --query "[0].value" -o tsv)
for c in raw clean; do az storage container create --account-name p22st$SUFFIX -n $c --account-key $KEY; done
printf 'store,total\nleeds,120\nyork,95\n' > sales.csv
az storage blob upload --account-name p22st$SUFFIX -c raw -n sales.csv -f sales.csv --account-key $KEY
az datafactory create -g rg-p22 -n adf-p22-$SUFFIX -l $LOC
ADF=$(az datafactory show -g rg-p22 -n adf-p22-$SUFFIX --query id -o tsv)
az rest --method patch --url "$ADF?api-version=2018-06-01" --body '{"identity":{"type":"SystemAssigned"}}'
PID=$(az rest --method get --url "$ADF?api-version=2018-06-01" --query identity.principalId -o tsv)
SID=$(az storage account show -g rg-p22 -n p22st$SUFFIX --query id -o tsv)
sleep 30
az role assignment create --assignee-object-id $PID --assignee-principal-type ServicePrincipal \
  --role "Storage Blob Data Contributor" --scope $SID
sed "s/STORAGE/p22st$SUFFIX/" p22-adf/linked.json > linked.json
F="--factory-name adf-p22-$SUFFIX -g rg-p22"
az datafactory linked-service create $F --linked-service-name lake --properties @linked.json
az datafactory dataset create $F --dataset-name rawfiles --properties @p22-adf/raw.json
az datafactory dataset create $F --dataset-name cleanfiles --properties @p22-adf/clean.json
az datafactory pipeline create $F --name nightly --pipeline @p22-adf/pipeline.json
sleep 90
# --- Test: the run reads Succeeded and sales.csv appears in clean
RUN=$(az datafactory pipeline create-run $F --name nightly --query runId -o tsv)
sleep 90
az datafactory pipeline-run show $F --run-id $RUN --query status -o tsv
az storage blob list --account-name p22st$SUFFIX -c clean --account-key $KEY --query "[].name" -o tsv
# --- Clean up
az group delete -n rg-p22 --yes --no-wait
