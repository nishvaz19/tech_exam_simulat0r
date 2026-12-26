"""Bronze to silver to gold. A watermark of loaded file names makes reruns safe."""
import csv, json, os, sys
from collections import defaultdict
from decimal import Decimal, InvalidOperation

root = sys.argv[1]
for layer in ("silver", "gold"):
    os.makedirs(f"{root}/{layer}", exist_ok=True)
def read(path):
    return list(csv.DictReader(open(path))) if os.path.exists(path) else []
def write(path, fields, rows):
    with open(path, "w", newline="") as f:
        w = csv.DictWriter(f, fields); w.writeheader(); w.writerows(rows)

fields = ["order_id", "day", "store", "amount"]
mark = f"{root}/silver/watermark.json"
done = json.load(open(mark)) if os.path.exists(mark) else []
clean = {r["order_id"]: r for r in read(f"{root}/silver/clean.csv")}
bad = read(f"{root}/silver/quarantine.csv")
new = [n for n in sorted(os.listdir(f"{root}/bronze")) if n not in done]
for name in new:
    for row in read(f"{root}/bronze/{name}"):
        try:
            Decimal(row["amount"]); clean[row["order_id"]] = row
        except InvalidOperation:
            bad.append(row)
write(f"{root}/silver/clean.csv", fields, clean.values())
write(f"{root}/silver/quarantine.csv", fields, bad)
totals = defaultdict(Decimal)
for r in clean.values():
    totals[r["day"]] += Decimal(r["amount"])
write(f"{root}/gold/daily.csv", ["day", "total"], [{"day": d, "total": t} for d, t in sorted(totals.items())])
json.dump(done + new, open(mark, "w"))
print("new files:", len(new), "clean rows:", len(clean), "quarantined:", len(bad))
