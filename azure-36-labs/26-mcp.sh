# --- Build (a remote MCP server on Azure Functions, Flex Consumption)
az group create -n rg-p26 -l $LOC
az storage account create -n p26st$SUFFIX -g rg-p26 -l $LOC --sku Standard_LRS --allow-blob-public-access false
az functionapp create -g rg-p26 -n fn-p26-$SUFFIX --storage-account p26st$SUFFIX \
  --flexconsumption-location $LOC --runtime python --runtime-version 3.12
sleep 60
(cd p26-mcp && func azure functionapp publish fn-p26-$SUFFIX --python)
sleep 60
# --- Test: no key is refused; with the key a client lists the tool and calls it
export MCP_URL=https://fn-p26-$SUFFIX.azurewebsites.net/runtime/webhooks/mcp
curl -s -o /dev/null -w "without key: %{http_code}\n" -X POST $MCP_URL
MCP_KEY=$(az functionapp keys list -g rg-p26 -n fn-p26-$SUFFIX --query systemKeys.mcp_extension -o tsv) \
  python3 p26-mcp/client.py
# --- Clean up
az group delete -n rg-p26 --yes --no-wait
