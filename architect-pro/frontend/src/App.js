import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './App.css';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';
const WS_URL = process.env.REACT_APP_WS_URL || 'ws://localhost:8000/ws/metrics';

function App() {
  const [metrics, setMetrics] = useState(null);
  const [projects, setProjects] = useState([]);
  const [agentLogs, setAgentLogs] = useState([]);
  const [metricsHistory, setMetricsHistory] = useState([]);
  const [newProject, setNewProject] = useState({ name: '', architecture_type: 'microservices' });

  useEffect(() => {
    // WebSocket Setup
    const ws = new WebSocket(WS_URL);
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setMetrics(data);
      setMetricsHistory(prev => [...prev.slice(-19), {
        time: new Date().toLocaleTimeString(),
        velocity: data.velocity,
        codeGen: data.code_generated
      }]);
    };
    return () => ws.close();
  }, []);

  useEffect(() => {
    // Poll for static data
    const fetchData = async () => {
      try {
        const [projRes, logRes] = await Promise.all([
          fetch(`${API_BASE}/projects`),
          fetch(`${API_BASE}/agents/logs?limit=10`)
        ]);
        setProjects(await projRes.json());
        setAgentLogs(await logRes.json());
      } catch (e) { console.error(e); }
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await fetch(`${API_BASE}/projects`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(newProject)
    });
    setNewProject({...newProject, name: ''});
  };

  return (
    <div className="App">
      <header><h1>🏗️ Architect Pro Enterprise</h1></header>
      
      <div className="dashboard">
        <div className="metrics-row">
           <div className="card"><h3>Velocity</h3><h1>{metrics?.velocity || '--'}</h1></div>
           <div className="card"><h3>Active Agents</h3><h1>{metrics?.agents_active || '--'}</h1></div>
           <div className="card"><h3>Code Lines</h3><h1>{metrics?.code_generated || '--'}</h1></div>
        </div>

        <div className="chart-container card">
          <h3>Real-time System Velocity</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={metricsHistory}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis domain={['auto', 'auto']} />
              <Tooltip />
              <Line type="monotone" dataKey="velocity" stroke="#8884d8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="main-content">
          <div className="card project-section">
            <h3>Deploy Project</h3>
            <form onSubmit={handleCreate}>
              <input value={newProject.name} onChange={e=>setNewProject({...newProject, name: e.target.value})} placeholder="Project Name" />
              <select value={newProject.architecture_type} onChange={e=>setNewProject({...newProject, architecture_type: e.target.value})}>
                <option value="microservices">Microservices</option>
                <option value="hexagonal">Hexagonal</option>
              </select>
              <button type="submit">Deploy</button>
            </form>
            <div className="list">
              {projects.map(p => <div key={p.id} className="item"><b>{p.name}</b> ({p.architecture_type})</div>)}
            </div>
          </div>

          <div className="card log-section">
            <h3>Agent Logs</h3>
            <div className="list">
              {agentLogs.map((l, i) => (
                <div key={i} className="item">
                  <span className={`tag ${l.agent_role}`}>{l.agent_role}</span> {l.action}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;
