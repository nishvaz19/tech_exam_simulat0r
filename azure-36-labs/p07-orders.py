import json, os, sys
from azure.identity import AzureCliCredential
from azure.servicebus import ServiceBusClient, ServiceBusMessage
from azure.cosmos import CosmosClient

cred = AzureCliCredential()
bus = ServiceBusClient(os.environ["SB_HOST"], cred)
box = (CosmosClient(os.environ["COSMOS_URL"], cred)
       .get_database_client("shop").get_container_client("orders"))

with bus:
    if sys.argv[1] == "send":
        good = [json.dumps({"id": f"o{i}", "customerId": f"c{i % 3}", "total": 10 * i})
                for i in range(1, 6)]
        with bus.get_queue_sender("orders") as s:
            for body in good + [good[0], "this is not an order"]:
                s.send_messages(ServiceBusMessage(body))
        print("sent 7 messages: 5 orders, 1 duplicate, 1 broken")
    else:
        with bus.get_queue_receiver("orders", max_wait_time=10) as r:
            for msg in r:
                try:
                    box.upsert_item(json.loads(str(msg)))  # same id twice stores once
                    r.complete_message(msg)
                    print("stored", msg)
                except ValueError:
                    r.dead_letter_message(msg, reason="bad-json")
                    print("dead-lettered", msg)
