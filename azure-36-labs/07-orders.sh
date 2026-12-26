# --- Build
az group create -n rg-p07 -l $LOC
az servicebus namespace create -g rg-p07 -n sb-p07-$SUFFIX -l $LOC --sku Basic
az servicebus queue create -g rg-p07 --namespace-name sb-p07-$SUFFIX -n orders
az cosmosdb create -g rg-p07 -n cos-p07-$SUFFIX --enable-free-tier true --locations regionName=$LOC
az cosmosdb sql database create -g rg-p07 -a cos-p07-$SUFFIX -n shop --throughput 400
az cosmosdb sql container create -g rg-p07 -a cos-p07-$SUFFIX -d shop -n orders -p /customerId
SBID=$(az servicebus namespace show -g rg-p07 -n sb-p07-$SUFFIX --query id -o tsv)
az role assignment create --assignee $ME --role "Azure Service Bus Data Owner" --scope $SBID
az cosmosdb sql role assignment create -g rg-p07 -a cos-p07-$SUFFIX --principal-id $ME \
  --role-definition-id 00000000-0000-0000-0000-000000000002 --scope "/"
python -m venv ~/labenv && source ~/labenv/bin/activate
pip install azure-identity azure-servicebus azure-cosmos
export SB_HOST=sb-p07-$SUFFIX.servicebus.windows.net
export COSMOS_URL=https://cos-p07-$SUFFIX.documents.azure.com:443/
sleep 120
# --- Test: 5 orders end up stored; 1 message sits in the dead-letter queue
python p07-orders.py send
python p07-orders.py work
az servicebus queue show -g rg-p07 --namespace-name sb-p07-$SUFFIX -n orders --query countDetails
# --- Clean up
az group delete -n rg-p07 --yes --no-wait
