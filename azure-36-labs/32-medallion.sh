# --- Build (a data lake with bronze, silver and gold containers)
az group create -n rg-p32 -l $LOC
az storage account create -n p32st$SUFFIX -g rg-p32 -l $LOC --sku Standard_LRS --hns true --allow-blob-public-access false
SID=$(az storage account show -n p32st$SUFFIX -g rg-p32 --query id -o tsv)
az role assignment create --assignee $ME --role "Storage Blob Data Contributor" --scope $SID
sleep 90
for C in bronze silver gold; do az storage container create -n $C --account-name p32st$SUFFIX --auth-mode login -o none; done
az storage blob upload-batch -d bronze -s p32-data --account-name p32st$SUFFIX --auth-mode login --overwrite -o none
# --- Test: clean the files, run again, and see that the totals do not change
WORK=$(mktemp -d); mkdir $WORK/bronze
az storage blob download-batch -s bronze -d $WORK/bronze --account-name p32st$SUFFIX --auth-mode login -o none
python3 p32-medallion.py $WORK
cp $WORK/gold/daily.csv $WORK/first.csv
python3 p32-medallion.py $WORK
cmp $WORK/first.csv $WORK/gold/daily.csv && echo "rerun safe: totals unchanged"
cat $WORK/gold/daily.csv
for C in silver gold; do az storage blob upload-batch -d $C -s $WORK/$C --account-name p32st$SUFFIX --auth-mode login --overwrite -o none; done
rm -rf $WORK
# --- Clean up
az group delete -n rg-p32 --yes --no-wait
