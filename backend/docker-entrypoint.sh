#!/bin/sh
set -e

echo "Waiting for database..."
python - <<'PYEOF'
import time
import sys
from sqlalchemy import create_engine
from sqlalchemy.exc import OperationalError
from app.core.config import settings

engine = create_engine(settings.DATABASE_URL)
for attempt in range(30):
    try:
        with engine.connect():
            print("Database is ready.")
            sys.exit(0)
    except OperationalError:
        print(f"Database not ready, retrying ({attempt + 1}/30)...")
        time.sleep(2)
print("Could not connect to database.")
sys.exit(1)
PYEOF

echo "Running database migrations..."
alembic upgrade head

echo "Seeding database..."
python -m app.seed

echo "Starting application..."
exec uvicorn app.main:app --host 0.0.0.0 --port 8000
