import datetime
import azure.functions as func
import azure.durable_functions as df

app = df.DFApp(http_auth_level=func.AuthLevel.FUNCTION)


@app.route(route="loans", methods=["POST"])
@app.durable_client_input(client_name="client")
async def start(req: func.HttpRequest, client):
    instance = await client.start_new("loan", None, req.get_json())
    return client.create_check_status_response(req, instance)


@app.orchestration_trigger(context_name="context")
def loan(context: df.DurableOrchestrationContext):
    if context.get_input()["amount"] <= 1000:
        return "approved automatically"
    deadline = context.current_utc_datetime + datetime.timedelta(minutes=30)
    timer = context.create_timer(deadline)
    decision = context.wait_for_external_event("decision")
    winner = yield context.task_any([decision, timer])
    if winner == decision:
        timer.cancel()
        return decision.result
    return "expired"
