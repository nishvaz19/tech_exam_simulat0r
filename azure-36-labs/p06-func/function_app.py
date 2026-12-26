import logging
import azure.functions as func

app = func.FunctionApp()

@app.event_grid_trigger(arg_name="event")
def claim_received(event: func.EventGridEvent):
    logging.info("Claim received: %s", event.subject)
