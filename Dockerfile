# Use a slim, official Python base image
FROM python:3.11-slim

# Set environment variables
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PORT=8000

# Set working directory
WORKDIR /app

# Install system dependencies if required
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements and install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application source code
COPY src/ ./src/

# Run the data ingestion script to download, clean, and cache the dataset
RUN python src/data/ingest.py

# Expose port
EXPOSE 8000

# Command to run the application using Uvicorn
CMD uvicorn src.backend.app:app --host 0.0.0.0 --port $PORT
