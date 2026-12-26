# --- Build (Standard tier, which topics need; it bills while it exists, so clean up today)
az group create -n rg-p34 -l $LOC
az servicebus namespace create -g rg-p34 -n sb-p34-$SUFFIX -l $LOC --sku Standard
az servicebus queue create -g rg-p34 --namespace-name sb-p34-$SUFFIX -n invoices
az servicebus topic create -g rg-p34 --namespace-name sb-p34-$SUFFIX -n orders
for S in billing shipping analytics; do
  az servicebus topic subscription create -g rg-p34 --namespace-name sb-p34-$SUFFIX --topic-name orders -n $S -o none
done
SBID=$(az servicebus namespace show -g rg-p34 -n sb-p34-$SUFFIX --query id -o tsv)
az role assignment create --assignee $ME --role "Azure Service Bus Data Owner" --scope $SBID
python3 -m venv ~/labenv && source ~/labenv/bin/activate
pip install azure-identity azure-servicebus
export SB_HOST=sb-p34-$SUFFIX.servicebus.windows.net
sleep 120
# --- Test: the queue message is taken once; the topic message reaches all three subscribers
python3 p34-messages.py
# --- Clean up
az group delete -n rg-p34 --yes --no-wait
