#!/data/data/com.termux/files/usr/bin/bash

# Start services in tmux
tmux new-session -d -s architect

# PostgreSQL
tmux send-keys -t architect "pg_ctl -D \$PREFIX/var/lib/postgresql start" C-m
tmux split-window -h -t architect

# Redis  
tmux send-keys -t architect "redis-server" C-m
tmux split-window -v -t architect

# Backend
tmux send-keys -t architect "cd ~/ARCHITECT_Pro-Enterprise/backend && source venv/bin/activate && uvicorn architect_pro_harmonious:app --host 0.0.0.0 --port 8000" C-m
tmux split-window -v -t architect

# Frontend
tmux send-keys -t architect "cd ~/ARCHITECT_Pro-Enterprise/frontend && npm start" C-m

# Attach to session
tmux attach -t architect
