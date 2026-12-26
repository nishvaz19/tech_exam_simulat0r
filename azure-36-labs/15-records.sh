# --- Build
az group create -n rg-p15 -l $LOC
az storage account create -n p15st$SUFFIX -g rg-p15 -l $LOC --sku Standard_LRS --allow-blob-public-access false
ID=$(az storage account show -g rg-p15 -n p15st$SUFFIX --query id -o tsv)
az role assignment create --assignee $ME --role "Storage Blob Data Contributor" --scope $ID
sleep 90
az storage container create --account-name p15st$SUFFIX -n records --auth-mode login
cat > lifecycle.json <<'JSON'
{"rules": [{"enabled": true, "name": "age-out", "type": "Lifecycle", "definition": {
  "filters": {"blobTypes": ["blockBlob"], "prefixMatch": ["records/"]},
  "actions": {"baseBlob": {"tierToCool": {"daysAfterModificationGreaterThan": 30},
    "tierToArchive": {"daysAfterModificationGreaterThan": 180}}}}}]}
JSON
az storage account management-policy create -g rg-p15 --account-name p15st$SUFFIX --policy @lifecycle.json
echo "trade 1001" > trade.txt
az storage blob upload --account-name p15st$SUFFIX -c records -n trade.txt -f trade.txt --auth-mode login
az storage container immutability-policy create -g rg-p15 --account-name p15st$SUFFIX -c records --period 1
# --- Test: the delete is refused, and the temporary link reads the file
az storage blob delete --account-name p15st$SUFFIX -c records -n trade.txt --auth-mode login
END=$(date -u -d '+10 minutes' '+%Y-%m-%dT%H:%MZ')
LINK=$(az storage blob generate-sas --account-name p15st$SUFFIX -c records -n trade.txt \
  --permissions r --expiry $END --auth-mode login --as-user --full-uri -o tsv)
curl -s "$LINK"
# --- Clean up (remove the UNLOCKED policy first; never lock it in a lab)
ETAG=$(az storage container immutability-policy show -g rg-p15 --account-name p15st$SUFFIX -c records --query etag -o tsv)
az storage container immutability-policy delete -g rg-p15 --account-name p15st$SUFFIX -c records --if-match "$ETAG"
az group delete -n rg-p15 --yes --no-wait
