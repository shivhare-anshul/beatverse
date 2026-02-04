#!/bin/bash
cd "$(dirname "$0")"
echo "Starting server on port 8080..."
echo "Open your browser and go to: http://localhost:8080"
echo "Press Ctrl+C to stop the server"
python3 -m http.server 8080
