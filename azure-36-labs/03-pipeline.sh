# First create a PUBLIC GitHub repository with a main branch. Then set its name:
export REPO="${REPO:-yourname/claims-site}"
# --- Build the trust (run in Cloud Shell)
az group create -n rg-p03 -l $LOC
CID=$(az ad app create --display-name gh-p03-$SUFFIX --query appId -o tsv)
az ad sp create --id $CID
SPID=$(az ad sp show --id $CID --query id -o tsv)
RG=$(az group show -n rg-p03 --query id -o tsv)
for role in "Contributor" "Storage Blob Data Contributor"; do
  az role assignment create --assignee-object-id $SPID --assignee-principal-type ServicePrincipal \
    --role "$role" --scope $RG
done
# New repositories use ID based subjects. Older ones use repo:owner/name:ref:refs/heads/main
read OID RID <<< $(curl -s https://api.github.com/repos/$REPO | jq -r '"\(.owner.id) \(.id)"')
SUBJECT="repo:${REPO%/*}@$OID/${REPO#*/}@$RID:ref:refs/heads/main"
echo "{\"name\":\"main\",\"issuer\":\"https://token.actions.githubusercontent.com\",\"subject\":\"$SUBJECT\",\"audiences\":[\"api://AzureADTokenExchange\"]}" > cred.json
az ad app federated-credential create --id $CID --parameters cred.json
echo "Repository variables: CLIENT_ID=$CID TENANT_ID=$(az account show --query tenantId -o tsv) SUB_ID=$SUB SUFFIX=$SUFFIX"
# --- Then copy the folder p03-repo into your repository and push.
# --- Test
az storage account show -n p03web$SUFFIX --query primaryEndpoints.web -o tsv
# --- Clean up
az group delete -n rg-p03 --yes --no-wait
az ad app delete --id $(az ad app list --display-name gh-p03-$SUFFIX --query "[0].appId" -o tsv)
