# --- Build (a stand-in for Copilot Studio: approved documents, a search, and a handover rule)
# Only one free search service is allowed per subscription: clean up lab 12 first.
az group create -n rg-p31 -l $LOC
az search service create -g rg-p31 -n srch-p31-$SUFFIX -l $LOC --sku free
python3 -m venv ~/labenv && source ~/labenv/bin/activate
pip install azure-search-documents
export SEARCH_URL=https://srch-p31-$SUFFIX.search.windows.net
export SEARCH_KEY=$(az search admin-key show -g rg-p31 --service-name srch-p31-$SUFFIX --query primaryKey -o tsv)
# --- Test: two answers from policy, one handover for pay, one honest "I do not know"
python3 p31-leave.py
# --- Clean up
az group delete -n rg-p31 --yes --no-wait
