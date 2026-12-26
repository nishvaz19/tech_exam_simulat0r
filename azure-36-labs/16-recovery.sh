# --- Build
az group create -n rg-p16 -l $LOC
az storage account create -n p16st$SUFFIX -g rg-p16 -l $LOC --sku Standard_LRS
az storage account file-service-properties update -g rg-p16 -n p16st$SUFFIX \
  --enable-delete-retention true --delete-retention-days 7
az storage share-rm create -g rg-p16 --storage-account p16st$SUFFIX -n cases
echo "case 77: signed statement" > case77.txt
az storage file upload --account-name p16st$SUFFIX -s cases --source case77.txt
SNAP=$(az storage share snapshot --account-name p16st$SUFFIX -n cases --query snapshot -o tsv)
# --- Test 1: delete the file, then bring it back from the snapshot
az storage file delete --account-name p16st$SUFFIX -s cases -p case77.txt
az storage file download --account-name p16st$SUFFIX -s cases -p case77.txt --snapshot $SNAP --dest restored.txt
cat restored.txt
az storage file upload --account-name p16st$SUFFIX -s cases --source restored.txt --path case77.txt
# --- Test 2: delete the whole share, then undelete it
az storage share-rm delete -g rg-p16 --storage-account p16st$SUFFIX -n cases --include snapshots --yes
VER=$(az storage share-rm list -g rg-p16 --storage-account p16st$SUFFIX --include-deleted --query "[?deleted].version | [0]" -o tsv)
sleep 40
az storage share-rm restore -g rg-p16 --storage-account p16st$SUFFIX -n cases --deleted-version $VER
az storage file list --account-name p16st$SUFFIX -s cases -o table
# --- Clean up
az group delete -n rg-p16 --yes --no-wait
