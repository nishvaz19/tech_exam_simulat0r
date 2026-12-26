# --- Build
az extension add -n automation --upgrade
az group create -n rg-p17 -l $LOC
az container create -g rg-p17 -n devbox --image mcr.microsoft.com/azuredocs/aci-helloworld \
  --os-type Linux --cpu 1 --memory 1 --ports 80 --ip-address Public
CG=$(az container show -g rg-p17 -n devbox --query id -o tsv)
az tag update --resource-id $CG --operation Merge --tags env=dev
az automation account create -g rg-p17 --automation-account-name aa-p17 -l $LOC --sku Free
AA=$(az automation account show -g rg-p17 --automation-account-name aa-p17 --query id -o tsv)
az rest --method patch --url "$AA?api-version=2023-11-01" --body '{"identity":{"type":"SystemAssigned"}}'
sleep 30
PID=$(az rest --method get --url "$AA?api-version=2023-11-01" --query identity.principalId -o tsv)
RG=$(az group show -n rg-p17 --query id -o tsv)
az role assignment create --assignee-object-id $PID --assignee-principal-type ServicePrincipal \
  --role Contributor --scope $RG
cat > stop-dev.ps1 <<'PS'
Connect-AzAccount -Identity | Out-Null
$groups = Get-AzResource -ResourceGroupName rg-p17 -ResourceType Microsoft.ContainerInstance/containerGroups -TagName env -TagValue dev
foreach ($g in $groups) {
  Invoke-AzRestMethod -Method POST -Path "$($g.ResourceId)/stop?api-version=2023-05-01" | Out-Null
  "Stopped $($g.Name)"
}
PS
az automation runbook create -g rg-p17 --automation-account-name aa-p17 -n Stop-Dev --type PowerShell -l $LOC
az automation runbook replace-content -g rg-p17 --automation-account-name aa-p17 -n Stop-Dev --content @stop-dev.ps1
az automation runbook publish -g rg-p17 --automation-account-name aa-p17 -n Stop-Dev
sleep 120
# --- Test: after the job, the container state reads Stopped
az automation runbook start -g rg-p17 --automation-account-name aa-p17 -n Stop-Dev
sleep 180
az container show -g rg-p17 -n devbox --query instanceView.state -o tsv
# Then in the portal: the runbook, Schedules, add a daily 19:00 schedule.
# --- Clean up
az group delete -n rg-p17 --yes --no-wait
