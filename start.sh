#!/bin/bash
echo "🚀 Starting services..."

# Start PostgreSQL
pg_ctl -D $PREFIX/var/lib/postgresql start 2>/dev/null || echo "PostgreSQL already running"

# Start Redis
redis-server --daemonize yes 2>/dev/null || echo "Redis already running"

echo "✅ Services started!"
echo ""
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:8000"
