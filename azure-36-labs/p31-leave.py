import os, re, time
from azure.core.credentials import AzureKeyCredential
from azure.search.documents import SearchClient
from azure.search.documents.indexes import SearchIndexClient
from azure.search.documents.indexes.models import SearchIndex, SimpleField, SearchableField

url, key = os.environ["SEARCH_URL"], AzureKeyCredential(os.environ["SEARCH_KEY"])
SearchIndexClient(url, key).create_or_update_index(SearchIndex(name="policies", fields=[
    SimpleField(name="id", type="Edm.String", key=True), SearchableField(name="text")]))
docs = SearchClient(url, "policies", key)
docs.upload_documents([{"id": str(i), "text": t} for i, t in enumerate([
    "Annual leave is 25 days each year plus public holidays.",
    "Sick leave longer than seven days needs a doctor's note.",
    "Parental leave requests need eight weeks notice."])])
time.sleep(5)
SKIP = set("how many do i get is a the my when need can what of to for much".split())
for question in ["How many annual leave days do I get?", "When is a sick note needed?",
                 "How much is my pay?", "Can I bring my dog?"]:
    words = [w for w in re.findall(r"[a-z]+", question.lower()) if w not in SKIP]
    if {"pay", "salary"} & set(words):
        answer = "Handing you to HR."
    else:
        hits = list(docs.search(" ".join(words), search_mode="any", top=1))
        answer = hits[0]["text"] if hits else "I do not know. Please ask HR."
    print(question, "->", answer)
