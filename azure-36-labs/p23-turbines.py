import json, os, sys, threading
from azure.identity import AzureCliCredential
from azure.eventhub import EventData, EventHubProducerClient, EventHubConsumerClient

host, hub, cred = os.environ["EH_HOST"], "telemetry", AzureCliCredential()

if sys.argv[1] == "send":
    with EventHubProducerClient(host, hub, cred) as producer:
        batch = producer.create_batch()
        for i in range(30):
            turbine = i % 3 + 1
            temp = 90 if turbine == 2 else 60 + i % 5
            batch.add(EventData(json.dumps({"turbine": turbine, "temp": temp})))
        producer.send_batch(batch)
    print("sent 30 readings")
else:
    readings = {}

    def on_event(partition, event):
        if event:
            r = json.loads(event.body_as_str())
            readings.setdefault(r["turbine"], []).append(r["temp"])

    client = EventHubConsumerClient(host, hub, consumer_group="$Default", credential=cred)
    threading.Timer(30, client.close).start()  # listen for 30 seconds
    client.receive(on_event=on_event, starting_position="-1")
    for turbine, temps in sorted(readings.items()):
        average = sum(temps) / len(temps)
        print(turbine, round(average, 1), "ALERT" if average > 80 else "ok")
