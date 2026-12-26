# --- Build
az group create -n rg-p10 -l $LOC
az monitor log-analytics workspace create -g rg-p10 -n law-p10
LAW=$(az monitor log-analytics workspace show -g rg-p10 -n law-p10 --query id -o tsv)
az monitor diagnostic-settings subscription create -n p10-activity -l $LOC --workspace $LAW \
  --logs '[{"category":"Administrative","enabled":true}]'
az monitor action-group create -g rg-p10 -n oncall --short-name oncall --action email me $UPN
AG=$(az monitor action-group show -g rg-p10 -n oncall --query id -o tsv)
az network nsg create -g rg-p10 -n nsg-watched
az monitor activity-log alert create -g rg-p10 -n firewall-changed \
  --scope /subscriptions/$SUB/resourceGroups/rg-p10 --action-group $AG \
  --condition category=Administrative and operationName=Microsoft.Network/networkSecurityGroups/securityRules/write
sleep 300
# --- Test: make a risky change, wait for the email, then investigate
az network nsg rule create -g rg-p10 --nsg-name nsg-watched -n open-rdp --priority 100 \
  --access Allow --protocol Tcp --direction Inbound --source-address-prefixes Internet \
  --destination-port-ranges 3389
# In the workspace, Logs (allow 15 minutes):
#   AzureActivity | where OperationNameValue has "SECURITYRULES" | project TimeGenerated, Caller, ActivityStatusValue
az network nsg rule delete -g rg-p10 --nsg-name nsg-watched -n open-rdp
# --- Clean up
az monitor diagnostic-settings subscription delete -n p10-activity --yes
az group delete -n rg-p10 --yes --no-wait
