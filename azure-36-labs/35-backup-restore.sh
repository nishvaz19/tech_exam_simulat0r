# --- Build (versioning and soft delete protect a clinic's record file)
az group create -n rg-p35 -l $LOC
az storage account create -n p35st$SUFFIX -g rg-p35 -l $LOC --sku Standard_LRS --allow-blob-public-access false
az storage account blob-service-properties update -n p35st$SUFFIX -g rg-p35 --enable-versioning true \
  --enable-delete-retention true --delete-retention-days 7 -o none
SID=$(az storage account show -n p35st$SUFFIX -g rg-p35 --query id -o tsv)
az role assignment create --assignee $ME --role "Storage Blob Data Contributor" --scope $SID
sleep 90
az storage container create -n records --account-name p35st$SUFFIX --auth-mode login
echo "patient,visit" > /tmp/p35.csv; echo "A,2026-12-01" >> /tmp/p35.csv
az storage blob upload -c records -n patients.csv -f /tmp/p35.csv --account-name p35st$SUFFIX --auth-mode login -o none
# --- Test: damage the file, delete it, restore the first version and time the recovery
echo "CORRUPTED" > /tmp/p35-bad.csv
az storage blob upload -c records -n patients.csv -f /tmp/p35-bad.csv --account-name p35st$SUFFIX --auth-mode login --overwrite -o none
az storage blob delete -c records -n patients.csv --account-name p35st$SUFFIX --auth-mode login
START=$(date +%s)
GOOD=$(az storage blob list -c records --include v --account-name p35st$SUFFIX --auth-mode login \
  --query "[?name=='patients.csv'].versionId | sort(@) | [0]" -o tsv)
az storage blob download -c records -n patients.csv --version-id "$GOOD" -f /tmp/p35-restored.csv \
  --account-name p35st$SUFFIX --auth-mode login -o none
az storage blob upload -c records -n patients.csv -f /tmp/p35-restored.csv --account-name p35st$SUFFIX --auth-mode login --overwrite -o none
cmp /tmp/p35.csv /tmp/p35-restored.csv && echo "restored in $(( $(date +%s) - START )) seconds"
# --- Clean up
rm -f /tmp/p35.csv /tmp/p35-bad.csv /tmp/p35-restored.csv
az group delete -n rg-p35 --yes --no-wait
