# --- Build (a pretend intruder: an identity with too much access, and a risky firewall rule you add)
az group create -n rg-p33 -l $LOC
az identity create -g rg-p33 -n suspect -l $LOC
export PID=$(az identity show -g rg-p33 -n suspect --query principalId -o tsv)
export RGID=$(az group show -n rg-p33 --query id -o tsv)
sleep 30
az role assignment create --assignee-object-id $PID --assignee-principal-type ServicePrincipal --role Contributor --scope $RGID
az storage account create -n p33st$SUFFIX -g rg-p33 -l $LOC --sku Standard_LRS --allow-blob-public-access false
az disk create -g rg-p33 -n evidence-disk -l $LOC --size-gb 4 --sku Standard_LRS
az network nsg create -g rg-p33 -n nsg -l $LOC
az network nsg rule create -g rg-p33 --nsg-name nsg -n open-rdp --priority 100 --access Allow \
  --protocol Tcp --source-address-prefixes Internet --destination-port-ranges 3389
# --- Test: respond in order. Contain, rotate, keep evidence, search, remove
az role assignment delete --assignee $PID --scope $RGID
OLDKEY=$(az storage account keys list -n p33st$SUFFIX -g rg-p33 --query "[0].value" -o tsv)
az storage account keys renew -n p33st$SUFFIX -g rg-p33 --key primary -o none
NEWKEY=$(az storage account keys list -n p33st$SUFFIX -g rg-p33 --query "[0].value" -o tsv)
[ "$OLDKEY" != "$NEWKEY" ] && echo "key rotated"; OLDKEY=""; NEWKEY=""
az snapshot create -g rg-p33 -n evidence-snap --source evidence-disk -o none
sleep 120
az monitor activity-log list -g rg-p33 --offset 1h --query "[].{when:eventTimestamp,who:caller,what:operationName.value}" -o table
az network nsg rule delete -g rg-p33 --nsg-name nsg -n open-rdp
echo "Roles left for the suspect (should be none):"
az role assignment list --assignee $PID --scope $RGID --query "[].roleDefinitionName" -o tsv
# --- Clean up
az group delete -n rg-p33 --yes --no-wait
