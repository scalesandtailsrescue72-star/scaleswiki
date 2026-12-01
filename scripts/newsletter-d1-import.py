"""Generate D1 SQL from a private JSON array of Supabase newsletter records."""
import json
import sys

columns = (
    "id", "email", "first_name", "track", "status", "unsubscribe_token",
    "subscribed_at", "unsubscribed_at", "last_sent_week", "last_sent_at",
    "created_at", "updated_at",
)

def literal(value):
    if value is None:
        return "NULL"
    if type(value) is int:
        return str(value)
    if not isinstance(value, str) or "\x00" in value:
        raise ValueError("Unsupported field value")
    return "'" + value.replace("'", "''") + "'"


rows = json.load(sys.stdin)
if not isinstance(rows, list):
    raise ValueError("Expected an array")
statements = []
for row in rows:
    if set(row) != set(columns):
        raise ValueError("Unexpected source schema. Inspect the source before importing.")
    values = ", ".join(literal(row[column]) for column in columns)
    statements.append(f"INSERT INTO newsletter_subscribers ({', '.join(columns)}) VALUES ({values});")
print("\n".join(statements))
