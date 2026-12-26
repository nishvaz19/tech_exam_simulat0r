# --- Build
az extension add -n logic --upgrade
az group create -n rg-p13 -l $LOC
cat > expense.json <<'JSON'
{"definition": {
 "$schema": "https://schema.management.azure.com/providers/Microsoft.Logic/schemas/2016-06-01/workflowdefinition.json#",
 "contentVersion": "1.0.0.0",
 "triggers": {"manual": {"type": "Request", "kind": "Http", "inputs": {"schema": {
   "type": "object", "properties": {"amount": {"type": "number"}}, "required": ["amount"]}}}},
 "actions": {"check": {"type": "If",
   "expression": {"and": [{"lessOrEquals": ["@triggerBody()?['amount']", 500]}]},
   "actions": {"ok": {"type": "Response", "inputs": {"statusCode": 200, "body": "approved"}}},
   "else": {"actions": {"ask": {"type": "Response", "inputs": {"statusCode": 202, "body": "needs a manager"}}}}}}
}}
JSON
az logic workflow create -g rg-p13 -n expense -l $LOC --definition expense.json
WF=$(az logic workflow show -g rg-p13 -n expense --query id -o tsv)
URL=$(az rest --method post --url "$WF/triggers/manual/listCallbackUrl?api-version=2019-05-01" --query value -o tsv)
# --- Test: first answers approved, second answers needs a manager
curl -s -X POST "$URL" -H "Content-Type: application/json" -d '{"amount": 120}'; echo
curl -s -X POST "$URL" -H "Content-Type: application/json" -d '{"amount": 9000}'; echo
# --- Clean up
az group delete -n rg-p13 --yes --no-wait
