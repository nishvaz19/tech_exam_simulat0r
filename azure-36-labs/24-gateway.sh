# --- Build (Consumption tier; creation can take several minutes)
az group create -n rg-p24 -l $LOC
az apim create -g rg-p24 -n apim-p24-$SUFFIX -l $LOC --sku-name Consumption \
  --publisher-name Training --publisher-email $UPN
S="-g rg-p24 --service-name apim-p24-$SUFFIX"
az apim api create $S --api-id quotes --path quotes --display-name Quotes --protocols https
az apim api operation create $S --api-id quotes --operation-id get --display-name get --method GET --url-template /
cat > policy.json <<'JSON'
{"properties": {"format": "rawxml", "value": "<policies><inbound><base /><rate-limit calls=\"5\" renewal-period=\"60\" /><return-response><set-status code=\"200\" reason=\"OK\" /><set-body>price: 42</set-body></return-response></inbound><backend><base /></backend><outbound><base /></outbound><on-error><base /></on-error></policies>"}}
JSON
APIM=$(az apim show -g rg-p24 -n apim-p24-$SUFFIX --query id -o tsv)
az rest --method put --url "$APIM/apis/quotes/policies/policy?api-version=2022-08-01" --body @policy.json
KEY=$(az rest --method post --url "$APIM/subscriptions/master/listSecrets?api-version=2022-08-01" --query primaryKey -o tsv)
sleep 60
# --- Test: no key gives 401; with the key you see 200, then 429
URL=https://apim-p24-$SUFFIX.azure-api.net/quotes/
curl -s -o /dev/null -w "%{http_code}\n" $URL
for i in $(seq 10); do curl -s -o /dev/null -w "%{http_code} " -H "Ocp-Apim-Subscription-Key: $KEY" $URL; done; echo
# --- Clean up (purge so the name is freed)
az group delete -n rg-p24 --yes
az apim deletedservice purge --service-name apim-p24-$SUFFIX --location $LOC
