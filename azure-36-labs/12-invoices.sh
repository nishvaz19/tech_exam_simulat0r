# --- Build (one free tier of each service per subscription)
az group create -n rg-p12 -l $LOC
az cognitiveservices account create -g rg-p12 -n di-p12-$SUFFIX -l $LOC --kind FormRecognizer --sku F0 --yes
az search service create -g rg-p12 -n srch-p12-$SUFFIX -l $LOC --sku free
python -m venv ~/labenv && source ~/labenv/bin/activate
pip install azure-ai-documentintelligence azure-search-documents
export DI_URL=$(az cognitiveservices account show -g rg-p12 -n di-p12-$SUFFIX --query properties.endpoint -o tsv)
export DI_KEY=$(az cognitiveservices account keys list -g rg-p12 -n di-p12-$SUFFIX --query key1 -o tsv)
export SEARCH_URL=https://srch-p12-$SUFFIX.search.windows.net
export SEARCH_KEY=$(az search admin-key show -g rg-p12 --service-name srch-p12-$SUFFIX --query primaryKey -o tsv)
# --- Test: the vendor name and invoice total are printed from the search index
python p12-invoices.py
# --- Clean up
az group delete -n rg-p12 --yes --no-wait
