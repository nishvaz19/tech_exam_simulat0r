# Run first, and again in every new Cloud Shell session:  source 00-setup.sh
# Set LOC to a region your subscription allows, for example: export LOC=eastus2
export LOC="${LOC:-eastus}"
# SUFFIX keeps global names unique. It is saved so it survives a new session.
[ -f ~/.labsuffix ] || echo "$RANDOM$RANDOM" | cut -c1-6 > ~/.labsuffix
export SUFFIX=$(cat ~/.labsuffix)
export SUB=$(az account show --query id -o tsv)
export ME=$(az ad signed-in-user show --query id -o tsv)
export UPN=$(az ad signed-in-user show --query userPrincipalName -o tsv)
for p in Microsoft.Storage Microsoft.Web Microsoft.KeyVault Microsoft.Network Microsoft.Compute \
  Microsoft.Sql Microsoft.EventGrid Microsoft.ServiceBus Microsoft.DocumentDB Microsoft.ContainerInstance \
  Microsoft.App Microsoft.OperationalInsights Microsoft.Insights Microsoft.Devices \
  Microsoft.CognitiveServices Microsoft.Search Microsoft.Logic Microsoft.Automation \
  Microsoft.ContainerRegistry Microsoft.ContainerService Microsoft.ManagedIdentity \
  Microsoft.DataFactory Microsoft.EventHub Microsoft.ApiManagement; do az provider register -n $p -o none; done
echo "Region $LOC, suffix $SUFFIX"
