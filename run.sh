#!/bin/bash

echo "Starting Backend..."
cd backend
./mvnw spring-boot:run &
BACKEND_PID=$!

sleep 10

echo "Starting Frontend..."
cd ../frontend
npm install
npm run dev &

echo "Application started"
echo "Backend: http://localhost:8080"
echo "Frontend: http://localhost:5173"

wait $BACKEND_PID
