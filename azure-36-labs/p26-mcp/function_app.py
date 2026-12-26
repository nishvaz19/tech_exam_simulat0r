import azure.functions as func

app = func.FunctionApp()
ORDERS = {"o1": "shipped", "o2": "packing"}


@app.mcp_tool()
@app.mcp_tool_property(arg_name="order_id", description="Order number, for example o1", is_required=True)
def order_status(order_id: str) -> str:
    """Return the delivery status of one order. Read only."""
    return ORDERS.get(order_id, "unknown order")
