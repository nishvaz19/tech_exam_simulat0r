# --- Build
az extension add -n azure-iot --upgrade
az group create -n rg-p11 -l $LOC
az iot hub create -g rg-p11 -n iot-p11-$SUFFIX -l $LOC --sku F1 --partition-count 2
az storage account create -n p11st$SUFFIX -g rg-p11 -l $LOC --sku Standard_LRS
az storage container create --account-name p11st$SUFFIX -n alarms
CONN=$(az storage account show-connection-string -n p11st$SUFFIX -g rg-p11 -o tsv)
az iot hub message-endpoint create storage-container --hub-name iot-p11-$SUFFIX -g rg-p11 \
  --en alarmstore --container alarms --connection-string "$CONN" \
  --endpoint-resource-group rg-p11 --endpoint-subscription-id $SUB --encoding json --batch-frequency 60
az iot hub message-route create --hub-name iot-p11-$SUFFIX -g rg-p11 -n too-warm \
  --source devicemessages --endpoint-name alarmstore --condition '$body.temperature > 8'
az iot hub device-identity create --hub-name iot-p11-$SUFFIX -d fridge01
# --- Test: only the warm reading (12) is stored as an alarm
for t in 4 12; do
  az iot device send-d2c-message --hub-name iot-p11-$SUFFIX -d fridge01 \
    --data "{\"temperature\":$t}" --props '$.ct=application/json;$.ce=utf-8'
done
sleep 90
az storage blob list --account-name p11st$SUFFIX -c alarms --query "[].name" -o table
# --- Clean up
az group delete -n rg-p11 --yes --no-wait
