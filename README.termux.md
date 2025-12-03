# 🚀 Architect Pro Enterprise - Termux Edition

Running on Android/Termux without Docker.

## 📱 Quick Start

# View your repository
gh repo view Garrettc123/ARCHITECT_Pro-Enterprise --web

# Check latest release
gh release view v2.0.0 -R Garrettc123/ARCHITECT_Pro-Enterprise

# View repository info
gh repo view Garrettc123/ARCHITECT_Pro-Enterprise

## 🔧 Manual Setup

### 1. Install Dependencies
# Install tmux
pkg install tmux

# Create a startup script
cat > ~/ARCHITECT_Pro-Enterprise/start-termux.sh << 'EOF'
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
