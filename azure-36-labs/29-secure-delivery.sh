# --- Build (scan, preview, then deploy to test)
bash p29-delivery/scan.sh p29-delivery
PLANT=$(mktemp -d); printf 'AccountKey=%s\n' "$(head -c 30 /dev/urandom | base64 | tr -d '\n')" > $PLANT/config.txt
bash p29-delivery/scan.sh $PLANT >/dev/null && echo "scan missed the planted secret" || echo "planted fake secret was blocked"
rm -rf $PLANT
az group create -n rg-p29-test -l $LOC
az group create -n rg-p29-prod -l $LOC
az deployment group what-if -g rg-p29-test -f p29-delivery/main.bicep -p name=p29t$SUFFIX
az deployment group create -g rg-p29-test -f p29-delivery/main.bicep -p name=p29t$SUFFIX -o none
# --- Test: smoke test, approve production, release, then roll back
az storage account show -g rg-p29-test -n p29t$SUFFIX --query "{public:allowBlobPublicAccess,tls:minimumTlsVersion}" -o table
if ask "Smoke test read. Approve release to production?"; then
  az deployment group create -g rg-p29-prod -f p29-delivery/main.bicep -p name=p29p$SUFFIX release=1 -o none
  az deployment group create -g rg-p29-prod -f p29-delivery/main.bicep -p name=p29p$SUFFIX release=2 -o none
  az storage account show -g rg-p29-prod -n p29p$SUFFIX --query tags.release -o tsv
  echo "Rolling back to release 1"
  az deployment group create -g rg-p29-prod -f p29-delivery/main.bicep -p name=p29p$SUFFIX release=1 -o none
  az storage account show -g rg-p29-prod -n p29p$SUFFIX --query tags.release -o tsv
fi
# --- Clean up
az group delete -n rg-p29-test --yes --no-wait
az group delete -n rg-p29-prod --yes --no-wait
