// src/hooks/usePhytoApp.js
import { useState, useEffect } from 'react';

const API_BASE = "https://phyto-backend-1.onrender.com";
const ESP_BACKEND_URL = "https://esp32-backend-0f9l.onrender.com/api/start-test";

export function usePhytoApp() {
  const [view, setView] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);
  const [sensors, setSensors] = useState({ cu: 0, cd: 0, pb: 0 });
  const [predictions, setPredictions] = useState([]);
  const [logs, setLogs] = useState([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [error, setError] = useState(null);

  const handleAuth = async (e, type, authForm) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/${type}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authForm)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Authentication failed");
      if (type === 'login') {
        setCurrentUser(data.user);
        setView('dashboard');
      } else { setView('login'); }
    } catch (err) { setError(err.message); }
  };

  const startHardwareTest = async () => {
    if (!currentUser) return;
    setIsTesting(true);
    try {
      const res = await fetch(ESP_BACKEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deviceId: currentUser.deviceId, action: 'start_analysis' })
      });
      if (!res.ok) throw new Error("Hardware signaling failed.");
      setError("SIGNAL SENT: Hardware analysis initiated.");
      setTimeout(() => setError(null), 3000);
    } catch (err) { setError(err.message); }
    finally { setIsTesting(false); }
  };

  const extractResultFromDB = async () => {
    if (!currentUser) return;
    setIsSyncing(true);
    try {
      const res = await fetch(`${API_BASE}/analyze-latest/${currentUser.deviceId}`);
      const data = await res.json();
      setSensors(data.sensors || { cu: 0, cd: 0, pb: 0 });
      setPredictions(data.recommendations || []);
    } catch (err) { setError(err.message); }
    finally { setTimeout(() => setIsSyncing(false), 800); }
  };

  return {
    view, setView, currentUser, setCurrentUser, sensors, predictions, 
    logs, setLogs, isSyncing, isTesting, error, setError,
    handleAuth, startHardwareTest, extractResultFromDB
  };
}