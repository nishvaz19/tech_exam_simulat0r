# --- Build (a model that calls your MCP server; without model quota you test the server only)
export FLOC="${FLOC:-eastus2}"
az group create -n rg-p30 -l $LOC
az storage account create -n p30st$SUFFIX -g rg-p30 -l $LOC --sku Standard_LRS --allow-blob-public-access false
az functionapp create -g rg-p30 -n fn-p30-$SUFFIX --storage-account p30st$SUFFIX \
  --flexconsumption-location $LOC --runtime python --runtime-version 3.12
sleep 60
(cd p26-mcp && func azure functionapp publish fn-p30-$SUFFIX --python)
az cognitiveservices account create -n fdy-p30-$SUFFIX -g rg-p30 -l $FLOC --kind AIServices --sku S0 \
  --custom-domain fdy-p30-$SUFFIX --allow-project-management true --assign-identity --yes
az cognitiveservices account project create -n fdy-p30-$SUFFIX -g rg-p30 --project-name orders -l $FLOC
FID=$(az cognitiveservices account show -n fdy-p30-$SUFFIX -g rg-p30 --query id -o tsv)
az role assignment create --assignee $ME --role "Cognitive Services OpenAI User" --scope $FID
echo "Model quota in this region (empty means none):"
az cognitiveservices usage list -l $FLOC \
  --query "[?limit>\`0\` && contains(name.value,'GlobalStandard')].{model:name.value,limit:limit}" -o table
# Try small models in turn. Override with: export MODEL=name
export DEPLOYED=""
for m in ${MODEL:-gpt-4.1-mini gpt-5-mini gpt-5.4-mini}; do
  v=$(az cognitiveservices account list-models -n fdy-p30-$SUFFIX -g rg-p30 \
    --query "[?name=='$m' && format=='OpenAI'].version | sort(@) | [-1]" -o tsv)
  [ -n "$v" ] || continue
  if az cognitiveservices account deployment create -n fdy-p30-$SUFFIX -g rg-p30 --deployment-name chat \
      --model-name $m --model-version $v --model-format OpenAI --sku-name GlobalStandard --sku-capacity 1; then
    export DEPLOYED=$m; break
  fi
done
echo "Deployed model: ${DEPLOYED:-none. Explore the project at ai.azure.com and read the lab notes.}"
sleep 90
# --- Test: the model answers from the tool; a refund request has no tool to call
export MCP_URL=https://fn-p30-$SUFFIX.azurewebsites.net/runtime/webhooks/mcp
MCP_KEY=$(az functionapp keys list -g rg-p30 -n fn-p30-$SUFFIX --query systemKeys.mcp_extension -o tsv)
if [ -n "$DEPLOYED" ]; then
  TOKEN=$(az account get-access-token --resource https://ai.azure.com --query accessToken -o tsv)
  for Q in "Where is order o1?" "Refund order o1 now."; do
    echo "Question: $Q"
    jq -n --arg q "$Q" --arg url "$MCP_URL" --arg key "$MCP_KEY" '{model:"chat",input:$q,
      instructions:"You answer order status questions only. Use the tool. Say when you cannot do something.",
      tools:[{type:"mcp",server_label:"orders",server_url:$url,headers:{"x-functions-key":$key},
        allowed_tools:["order_status"],require_approval:"never"}]}' |
    curl -s https://fdy-p30-$SUFFIX.openai.azure.com/openai/v1/responses \
      -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d @- |
    jq -r 'if .error then .error.message else (.output[] |
      if .type=="mcp_call" then "tool " + .name + " returned " + (.output // "nothing")
      elif .type=="message" then .content[0].text else empty end) end'
  done
else
  echo "No model quota, so calling the tool directly."
  MCP_KEY=$MCP_KEY python3 p26-mcp/client.py
fi
MCP_KEY=""; TOKEN=""
# --- Clean up (purge so the name is freed)
az group delete -n rg-p30 --yes
az cognitiveservices account purge -n fdy-p30-$SUFFIX -g rg-p30 -l $FLOC
