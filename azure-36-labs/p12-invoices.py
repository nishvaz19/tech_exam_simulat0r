import os
from azure.core.credentials import AzureKeyCredential
from azure.ai.documentintelligence import DocumentIntelligenceClient
from azure.ai.documentintelligence.models import AnalyzeDocumentRequest
from azure.search.documents import SearchClient
from azure.search.documents.indexes import SearchIndexClient
from azure.search.documents.indexes.models import SearchIndex, SimpleField, SearchableField

URL = ("https://raw.githubusercontent.com/Azure-Samples/cognitive-services-REST-api-samples/"
       "master/curl/form-recognizer/rest-api/invoice.pdf")

reader = DocumentIntelligenceClient(os.environ["DI_URL"], AzureKeyCredential(os.environ["DI_KEY"]))
result = reader.begin_analyze_document("prebuilt-invoice", AnalyzeDocumentRequest(url_source=URL)).result()
fields = result.documents[0].fields
text = lambda name: fields[name].content if name in fields else ""

key = AzureKeyCredential(os.environ["SEARCH_KEY"])
SearchIndexClient(os.environ["SEARCH_URL"], key).create_or_update_index(SearchIndex(
    name="invoices",
    fields=[SimpleField(name="id", type="Edm.String", key=True),
            SearchableField(name="vendor"), SearchableField(name="total")]))
search = SearchClient(os.environ["SEARCH_URL"], "invoices", key)
search.upload_documents([{"id": "1", "vendor": text("VendorName"), "total": text("InvoiceTotal")}])

import time
time.sleep(5)
for hit in search.search("*"):
    print(hit["vendor"], hit["total"])
