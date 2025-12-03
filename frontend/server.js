const http = require('http');
http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end('<html><body style="background:linear-gradient(135deg,#667eea,#764ba2);color:white;font-family:Arial;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;text-align:center"><div><h1 style="font-size:3rem">🚀 Architect Pro Enterprise</h1><p>Backend: <a style="color:white" href="http://localhost:8000">http://localhost:8000</a></p><p>API Docs: <a style="color:white" href="http://localhost:8000/docs">http://localhost:8000/docs</a></p></div></body></html>');
}).listen(3000, () => console.log('Frontend: http://localhost:3000'));
