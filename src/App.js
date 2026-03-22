import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import MapView from "./Map";

const API = "https://war-backend-nli1.onrender.com";

function App() {
  const [history, setHistory] = useState([{ name: "#0", value: 1 }]);
  const [result, setResult] = useState("");
  const [events, setEvents] = useState([]);

  // 🔥 NEW: trigger for map animation
  const [trigger, setTrigger] = useState(0);

  const getColor = (val) => {
    if (val === "LOW") return "#22c55e";
    if (val === "MEDIUM") return "#facc15";
    return "#ef4444";
  };

  const simulate = async () => {
    const drones = Math.floor(Math.random() * 50);
    const missiles = Math.floor(Math.random() * 30);
    const munitions = Math.floor(Math.random() * 200);
    const fatalities = Math.floor(Math.random() * 10);
    const injuries = Math.floor(Math.random() * 20);

    try {
      const res = await axios.get(
        `${API}/predict?drones=${drones}&missiles=${missiles}&munitions=${munitions}&fatalities=${fatalities}&injuries=${injuries}`
      );

      const intensity = res.data.intensity;
      setResult(intensity);

      setHistory((prev) => [
        ...prev,
        {
          name: `#${prev.length + 1}`,
          value:
            intensity === "LOW"
              ? 1
              : intensity === "MEDIUM"
              ? 2
              : 3
        }
      ]);

      // 🔥 Live events
      setEvents((prev) => [
        `🚀 Attack detected (${intensity})`,
        ...prev.slice(0, 4)
      ]);

      // 🚀 TRIGGER MAP ANIMATION
      setTrigger((prev) => prev + 1);

    } catch (err) {
      console.error("API Error:", err);
    }
  };

  useEffect(() => {
    const interval = setInterval(simulate, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <h1>🌍 War Intelligence Dashboard</h1>

      {/* 🔥 Threat */}
      <div className="panel">
        <h2>Live Threat Level</h2>
        <h1 style={{ color: getColor(result) }}>
          {result || "Waiting..."}
        </h1>
      </div>

      {/* 🔥 Stats */}
      <div className="stats">
        <div className="card">Predictions: {history.length}</div>
        <div className="card">Current: {result || "N/A"}</div>
      </div>

      {/* 📊 Chart */}
      <div className="panel">
        <h2>Live Simulation Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={history}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#38bdf8" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 📡 Events */}
      <div className="panel">
        <h2>📡 Live Intelligence Feed</h2>
        {events.map((e, i) => (
          <p key={i}>{e}</p>
        ))}
      </div>

      {/* 🌍 Map with animation */}
      <div className="panel">
        <h2>🌍 War Map (Animated)</h2>
        <MapView trigger={trigger} />
      </div>
    </div>
  );
}

export default App;