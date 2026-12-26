import os
from azure.identity import AzureCliCredential
from azure.servicebus import ServiceBusClient, ServiceBusMessage

def take(receiver):
    with receiver as r:
        got = r.receive_messages(max_message_count=10, max_wait_time=10)
        for m in got:
            r.complete_message(m)
        return [str(m) for m in got]

with ServiceBusClient(os.environ["SB_HOST"], AzureCliCredential()) as bus:
    with bus.get_queue_sender("invoices") as s:
        s.send_messages(ServiceBusMessage("command: create invoice 1"))
    with bus.get_topic_sender("orders") as s:
        s.send_messages(ServiceBusMessage("order 1 placed"))
    print("queue, first worker:", take(bus.get_queue_receiver("invoices")))
    print("queue, second worker:", take(bus.get_queue_receiver("invoices")))
    for name in ("billing", "shipping", "analytics"):
        print(name + ":", take(bus.get_subscription_receiver("orders", name)))
