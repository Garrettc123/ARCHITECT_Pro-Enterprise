#!/bin/bash
echo "🚀 Starting Architect Pro Enterprise..."

# Kill existing sessions
tmux kill-session -t backend 2>/dev/null
tmux kill-session -t frontend 2>/dev/null

# Start Backend in tmux
echo "Starting Backend..."
tmux new-session -d -s backend "cd ~/ARCHITECT_Pro-Enterprise/backend && source venv/bin/activate && uvicorn architect_pro_harmonious:app --host 0.0.0.0 --port 8000 --reload"

# Start Frontend in tmux
echo "Starting Frontend..."
tmux new-session -d -s frontend "cd ~/ARCHITECT_Pro-Enterprise/frontend && npm start"

sleep 5

echo ""
echo "✅ All services running!"
echo ""
echo "📊 Access URLs:"
echo "  Frontend:  http://localhost:3000"
echo "  Backend:   http://localhost:8000"
echo "  API Docs:  http://localhost:8000/docs"
echo ""
echo "📝 View logs:"
echo "  Backend:  tmux attach -t backend"
echo "  Frontend: tmux attach -t frontend"
echo "  (Press Ctrl+B then D to detach)"
echo ""
