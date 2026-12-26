# --- Build
az group create -n rg-p01 -l $LOC --tags costcentre=training owner=me
RG=$(az group show -n rg-p01 --query id -o tsv)
az policy assignment create -n p01-regions --scope $RG \
  --policy e56962a6-4747-49cd-b67b-bf8b01975c4c \
  -p "{\"listOfAllowedLocations\":{\"value\":[\"$LOC\"]}}"
az policy assignment create -n p01-tag --scope $RG \
  --policy 871b6d14-10aa-478d-b590-94f262ecfa99 -p '{"tagName":{"value":"costcentre"}}'
az lock create -n keep -g rg-p01 --lock-type CanNotDelete
# --- Test (wait about 15 minutes for policy to apply; all three must FAIL)
az storage account create -n p01a$SUFFIX -g rg-p01 -l westeurope --tags costcentre=x --sku Standard_LRS
az storage account create -n p01b$SUFFIX -g rg-p01 -l $LOC --sku Standard_LRS
az group delete -n rg-p01 --yes
# --- Clean up
az lock delete -n keep -g rg-p01
az group delete -n rg-p01 --yes --no-wait
