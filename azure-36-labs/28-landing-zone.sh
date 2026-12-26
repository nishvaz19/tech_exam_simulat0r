# --- Build (two resource groups stand in for the platform and workload subscriptions)
az group create -n rg-p28-platform -l $LOC --tags owner=platform
az group create -n rg-p28-workload -l $LOC --tags owner=team1
az monitor log-analytics workspace create -g rg-p28-platform -n log-p28 -l $LOC
az network vnet create -g rg-p28-platform -n hub -l $LOC --address-prefixes 10.0.0.0/16 --subnet-name shared --subnet-prefixes 10.0.0.0/24
az network vnet create -g rg-p28-workload -n spoke -l $LOC --address-prefixes 10.1.0.0/16 --subnet-name app --subnet-prefixes 10.1.0.0/24
HUB=$(az network vnet show -g rg-p28-platform -n hub --query id -o tsv)
SPOKE=$(az network vnet show -g rg-p28-workload -n spoke --query id -o tsv)
az network vnet peering create -g rg-p28-platform --vnet-name hub -n to-spoke --remote-vnet $SPOKE --allow-vnet-access
az network vnet peering create -g rg-p28-workload --vnet-name spoke -n to-hub --remote-vnet $HUB --allow-vnet-access
LAW=$(az monitor log-analytics workspace show -g rg-p28-platform -n log-p28 --query id -o tsv)
az monitor diagnostic-settings subscription create -n p28-activity -l $LOC --workspace $LAW \
  --logs '[{"category":"Administrative","enabled":true}]'
export WSCOPE=$(az group show -n rg-p28-workload --query id -o tsv)
TAGPOL=$(az policy definition list --query "[?displayName=='Require a tag on resources'].name" -o tsv)
az policy assignment create -n p28-tag --policy $TAGPOL --scope $WSCOPE \
  --enforcement-mode DoNotEnforce --params '{"tagName":{"value":"costCentre"}}'
# --- Test: audit mode allows an untagged resource; enforce mode refuses the next one
az network vnet peering show -g rg-p28-workload --vnet-name spoke -n to-hub --query peeringState -o tsv
az network nsg create -g rg-p28-workload -n nsg-audit -l $LOC -o none && echo "audit mode: allowed"
az policy assignment update -n p28-tag --scope $WSCOPE --enforcement-mode Default -o none
echo "Waiting ten minutes for enforcement. The next command should be refused."
sleep 600
az network nsg create -g rg-p28-workload -n nsg-deny -l $LOC -o none
# --- Clean up
az policy assignment delete -n p28-tag --scope $WSCOPE
az monitor diagnostic-settings subscription delete -n p28-activity --yes
az group delete -n rg-p28-workload --yes --no-wait
az group delete -n rg-p28-platform --yes --no-wait
