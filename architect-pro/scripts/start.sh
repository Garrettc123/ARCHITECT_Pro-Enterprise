#!/bin/bash
echo "🚀 Starting Architect Pro Enterprise..."
docker-compose up --build -d
echo "✅ System Online."
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:8000/docs"
