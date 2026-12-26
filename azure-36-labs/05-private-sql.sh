# --- Build
az group create -n rg-p05 -l $LOC
az sql server create -g rg-p05 -n sql-p05-$SUFFIX -l $LOC --enable-ad-only-auth \
  --external-admin-principal-type User --external-admin-name $UPN --external-admin-sid $ME
az sql db create -g rg-p05 -s sql-p05-$SUFFIX -n patients -e GeneralPurpose -f Gen5 -c 2 \
  --compute-model Serverless --use-free-limit --free-limit-exhaustion-behavior AutoPause
az network vnet create -g rg-p05 -n vnet --address-prefixes 10.20.0.0/16 \
  --subnet-name endpoints --subnet-prefixes 10.20.1.0/24
SQLID=$(az sql server show -g rg-p05 -n sql-p05-$SUFFIX --query id -o tsv)
az network private-endpoint create -g rg-p05 -n pe-sql --vnet-name vnet --subnet endpoints \
  --private-connection-resource-id $SQLID --group-id sqlServer --connection-name sqlconn
az network private-dns zone create -g rg-p05 -n privatelink.database.windows.net
az network private-dns link vnet create -g rg-p05 -z privatelink.database.windows.net \
  -n link --virtual-network vnet --registration-enabled false
az network private-endpoint dns-zone-group create -g rg-p05 --endpoint-name pe-sql -n zg \
  --private-dns-zone privatelink.database.windows.net --zone-name sql
az sql server update -g rg-p05 -n sql-p05-$SUFFIX --enable-public-network false
# --- Test: a private 10.20 address is listed; portal Query editor from home is refused
az network private-dns record-set a list -g rg-p05 -z privatelink.database.windows.net \
  --query "[].{name:name,ip:aRecords[0].ipv4Address}" -o table
az sql server show -g rg-p05 -n sql-p05-$SUFFIX --query publicNetworkAccess
# --- Clean up
az group delete -n rg-p05 --yes --no-wait
