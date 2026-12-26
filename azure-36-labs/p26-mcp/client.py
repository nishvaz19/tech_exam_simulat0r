"""Smallest useful MCP client: initialize, list the tools, call one. Standard library only."""
import json, os, urllib.request

URL, KEY = os.environ["MCP_URL"], os.environ.get("MCP_KEY", "")
session = None


def send(method, params=None, number=None):
    global session
    message = {"jsonrpc": "2.0", "method": method}
    if params is not None:
        message["params"] = params
    if number is not None:
        message["id"] = number
    headers = {"Content-Type": "application/json", "Accept": "application/json, text/event-stream",
               "x-functions-key": KEY}
    if session:
        headers["Mcp-Session-Id"] = session
    request = urllib.request.Request(URL, json.dumps(message).encode(), headers)
    with urllib.request.urlopen(request, timeout=60) as reply:
        session = reply.headers.get("Mcp-Session-Id") or session
        if number is None:
            return None
        if "text/event-stream" in reply.headers.get("Content-Type", ""):
            for line in reply:
                if line.startswith(b"data:"):
                    data = json.loads(line[5:])
                    if data.get("id") == number:
                        return data
            raise SystemExit("no answer in the stream")
        return json.load(reply)


send("initialize", {"protocolVersion": "2025-06-18", "capabilities": {},
                    "clientInfo": {"name": "lab", "version": "1"}}, 1)
send("notifications/initialized")
print("tools:", [t["name"] for t in send("tools/list", {}, 2)["result"]["tools"]])
result = send("tools/call", {"name": "order_status", "arguments": {"order_id": "o1"}}, 3)["result"]
print("order o1:", result["content"][0]["text"])
