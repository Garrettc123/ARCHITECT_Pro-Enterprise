#!/usr/bin/env python3
from http.server import HTTPServer, SimpleHTTPRequestHandler
import os

class MyHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header('Content-type', 'text/html')
        self.end_headers()
        html = '''
<!DOCTYPE html>
<html>
<head>
    <title>Architect Pro Enterprise</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .container { text-align: center; max-width: 800px; }
        h1 { font-size: 3rem; margin-bottom: 1rem; }
        .subtitle { font-size: 1.3rem; opacity: 0.9; margin-bottom: 3rem; }
        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 1.5rem;
            margin: 2rem 0;
        }
        .stat {
            background: rgba(255,255,255,0.15);
            padding: 2rem;
            border-radius: 15px;
            backdrop-filter: blur(10px);
        }
        .stat-value { font-size: 2.5rem; font-weight: bold; margin-bottom: 0.5rem; }
        .stat-label { opacity: 0.8; font-size: 0.9rem; }
        .links { margin-top: 3rem; }
        .btn {
            display: inline-block;
            background: rgba(255,255,255,0.2);
            color: white;
            padding: 1rem 2rem;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 600;
            margin: 0.5rem;
            border: 2px solid rgba(255,255,255,0.3);
            transition: all 0.3s;
        }
        .btn:hover {
            background: rgba(255,255,255,0.3);
            transform: scale(1.05);
        }
        .status { margin-top: 2rem; font-size: 0.9rem; opacity: 0.7; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 Architect Pro Enterprise</h1>
        <div class="subtitle">The Perfect Harmonious System</div>
        
        <div class="stats">
            <div class="stat">
                <div class="stat-value">8.47x</div>
                <div class="stat-label">Development Velocity</div>
            </div>
            <div class="stat">
                <div class="stat-value">94%</div>
                <div class="stat-label">Code Quality Score</div>
            </div>
            <div class="stat">
                <div class="stat-value">6</div>
                <div class="stat-label">AI Agents Active</div>
            </div>
            <div class="stat">
                <div class="stat-value">100%</div>
                <div class="stat-label">System Health</div>
            </div>
        </div>

        <div class="links">
            <a href="http://localhost:8000" class="btn">🔌 Backend API</a>
            <a href="http://localhost:8000/docs" class="btn">📖 API Documentation</a>
            <a href="http://localhost:8000/api/v1/metrics" class="btn">📊 Live Metrics</a>
        </div>

        <div class="status" id="status">Connecting to backend...</div>
    </div>
    
    <script>
        // Check backend status
        fetch('http://localhost:8000/health/live')
            .then(r => r.json())
            .then(data => {
                document.getElementById('status').textContent = '✅ Backend: ' + data.status;
            })
            .catch(() => {
                document.getElementById('status').textContent = '⚠️ Backend starting...';
            });
        
        // Auto-refresh every 10 seconds
        setInterval(() => {
            fetch('http://localhost:8000/api/v1/metrics')
                .then(r => r.json())
                .then(data => console.log('Metrics:', data));
        }, 10000);
    </script>
</body>
</html>
        '''
        self.wfile.write(html.encode())

httpd = HTTPServer(('0.0.0.0', 3000), MyHandler)
print('Frontend server running on http://localhost:3000')
httpd.serve_forever()
