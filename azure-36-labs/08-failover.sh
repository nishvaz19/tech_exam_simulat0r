# --- Build (change LOC2 if your trial does not allow it)
export LOC2="${LOC2:-westus2}"
az group create -n rg-p08 -l $LOC
i=1
for r in $LOC $LOC2; do
  az container create -g rg-p08 -n web$i -l $r --image mcr.microsoft.com/azuredocs/aci-helloworld \
    --dns-name-label p08web$i-$SUFFIX --ports 80 --os-type Linux --cpu 1 --memory 1
  i=$((i+1))
done
az network traffic-manager profile create -g rg-p08 -n tm --routing-method Priority \
  --unique-dns-name p08-$SUFFIX --ttl 30 --protocol HTTP --port 80 --path /
for i in 1 2; do
  F=$(az container show -g rg-p08 -n web$i --query ipAddress.fqdn -o tsv)
  az network traffic-manager endpoint create -g rg-p08 --profile-name tm -n site$i \
    --type externalEndpoints --target $F --priority $i
done
# --- Test: stop the primary, wait two minutes, the name now answers from region two
nslookup p08-$SUFFIX.trafficmanager.net
az container stop -g rg-p08 -n web1
sleep 120
nslookup p08-$SUFFIX.trafficmanager.net
curl -sI http://p08-$SUFFIX.trafficmanager.net | head -1
# --- Clean up
az group delete -n rg-p08 --yes --no-wait
