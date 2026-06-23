---
title: "Data Pipelines 101: Building Robust ETL with Python"
date: "2026-05-20"
author: "Team JobsNSkills"
excerpt: "Learn how to design and build production-ready data pipelines using Python, from extracting raw data to loading transformed insights into your database."
tags: ["data-engineering", "python", "etl", "beginners"]
featuredImage: "/blog/data-pipeline.svg"
readingTime: 6
---

Data pipelines — often called ETL (Extract, Transform, Load) — are the backbone of modern data-driven organizations. They move and transform raw data into a usable format for analysis and machine learning.

## What is a Data Pipeline?

A data pipeline is a series of steps that:

1. **Extract** data from sources (APIs, databases, files)
2. **Transform** it (clean, validate, aggregate)
3. **Load** it into a destination (data warehouse, database)

## Building a Simple ETL Pipeline

Let's build a pipeline that extracts weather data, transforms it, and loads it into a SQLite database.

### Step 1: Extract

```python
import requests
import json
from datetime import datetime


def extract_weather_data(api_key: str, city: str) -> dict:
    """Extract weather data from OpenWeatherMap API."""
    url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={api_key}"
    response = requests.get(url)
    response.raise_for_status()
    return response.json()
```

### Step 2: Transform

```python
def transform_weather_data(raw: dict) -> dict:
    """Clean and structure raw weather data."""
    return {
        "city": raw["name"],
        "country": raw["sys"]["country"],
        "temperature_c": round(raw["main"]["temp"] - 273.15, 1),
        "feels_like_c": round(raw["main"]["feels_like"] - 273.15, 1),
        "humidity": raw["main"]["humidity"],
        "pressure": raw["main"]["pressure"],
        "weather": raw["weather"][0]["description"],
        "wind_speed": raw["wind"]["speed"],
        "recorded_at": datetime.utcnow().isoformat(),
    }
```

### Step 3: Load

```python
import sqlite3


def load_weather_data(transformed: dict, db_path: str = "weather.db"):
    """Load transformed data into SQLite database."""
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS weather_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            city TEXT,
            country TEXT,
            temperature_c REAL,
            feels_like_c REAL,
            humidity INTEGER,
            pressure INTEGER,
            weather TEXT,
            wind_speed REAL,
            recorded_at TEXT
        )
    """)

    cursor.execute("""
        INSERT INTO weather_records
        (city, country, temperature_c, feels_like_c, humidity,
         pressure, weather, wind_speed, recorded_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        transformed["city"], transformed["country"],
        transformed["temperature_c"], transformed["feels_like_c"],
        transformed["humidity"], transformed["pressure"],
        transformed["weather"], transformed["wind_speed"],
        transformed["recorded_at"]
    ))

    conn.commit()
    conn.close()
    print(f"✅ Loaded weather data for {transformed['city']}")
```

### Step 4: Orchestrate

```python
def run_pipeline(api_key: str, city: str):
    """Run the full ETL pipeline."""
    print(f"🚀 Starting ETL pipeline for {city}...")

    raw = extract_weather_data(api_key, city)
    print(f"✅ Extracted data for {raw['name']}")

    transformed = transform_weather_data(raw)
    print(f"✅ Transformed data — temp: {transformed['temperature_c']}°C")

    load_weather_data(transformed)
    print(f"✅ Pipeline complete!")


if __name__ == "__main__":
    run_pipeline(api_key="your-api-key", city="London")
```

## Making It Production-Ready

### Error Handling

Real pipelines fail. Handle it gracefully:

```python
import logging
from functools import wraps

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def retry(max_attempts=3):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    logger.warning(f"Attempt {attempt+1} failed: {e}")
                    if attempt == max_attempts - 1:
                        raise
        return wrapper
    return decorator


@retry(max_attempts=3)
def extract_weather_data(api_key, city):
    # ... extraction code
    pass
```

### Data Validation

Always validate your data before loading:

```python
from pydantic import BaseModel, Field


class WeatherRecord(BaseModel):
    city: str = Field(min_length=1)
    temperature_c: float = Field(ge=-50, le=60)
    humidity: int = Field(ge=0, le=100)


def validate(transformed: dict) -> WeatherRecord:
    return WeatherRecord(**transformed)
```

## Monitoring & Observability

In production, you need to know:

- **Did the pipeline run?** — Track success/failure
- **How long did it take?** — Measure latency
- **How many records were processed?** — Count volumes
- **Are there data quality issues?** — Check for anomalies

```python
import time
from dataclasses import dataclass


@dataclass
class PipelineMetrics:
    start_time: float
    records_processed: int
    errors: list[str]

    @property
    def duration(self) -> float:
        return time.time() - self.start_time

    def report(self):
        print(f"""
        📊 Pipeline Report
        ─────────────────
        Duration:    {self.duration:.2f}s
        Records:     {self.records_processed}
        Errors:      {len(self.errors)}
        Status:      {'✅ Success' if not self.errors else '⚠️ Partial'}
        """)
```

## Next Steps

Once your pipeline is running, explore:

- **Scheduling** — Run on a cron schedule or with Apache Airflow
- **Streaming** — Process real-time data with Kafka
- **Scaling** — Parallelize with Spark or Dask
- **Orchestration** — Manage complex DAGs with Airflow or Prefect

---

*Want to master data engineering? Our Data Engineering course covers ETL pipelines, data warehousing with Snowflake, orchestration with Airflow, and real-time streaming with Kafka. Next batch starts soon!*
