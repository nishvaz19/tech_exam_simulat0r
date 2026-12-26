# --- Build (Event Hubs Basic has a small hourly charge)
az group create -n rg-p23 -l $LOC
az eventhubs namespace create -g rg-p23 -n eh-p23-$SUFFIX -l $LOC --sku Basic
az eventhubs eventhub create -g rg-p23 --namespace-name eh-p23-$SUFFIX -n telemetry \
  --partition-count 2 --cleanup-policy Delete --retention-time 24
NS=$(az eventhubs namespace show -g rg-p23 -n eh-p23-$SUFFIX --query id -o tsv)
az role assignment create --assignee $ME --role "Azure Event Hubs Data Owner" --scope $NS
python -m venv ~/labenv && source ~/labenv/bin/activate
pip install azure-identity azure-eventhub
export EH_HOST=eh-p23-$SUFFIX.servicebus.windows.net
sleep 120
# --- Test: turbine 2 shows ALERT
python p23-turbines.py send
python p23-turbines.py read
# --- Clean up
az group delete -n rg-p23 --yes --no-wait
