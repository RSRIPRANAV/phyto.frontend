import React, { useState, useEffect } from 'react';
import { API_BASE, ESP_BACKEND_URL, SPECIES_REGISTRY } from './config/constants';

// UI Components
import Navbar from './components/Navbar';
import SearchOverlay from './components/SearchOverlay';

// Views
import HomeView from './pages/HomeView';
import AuthView from './pages/AuthView';
import DashboardView from './pages/DashboardView';
import LogsView from './pages/LogsView';
import LogDetailView from './pages/LogDetailView';

export default function App() {
  const [view, setView] = useState('home'); 
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [authForm, setAuthForm] = useState({ email: '', password: '', deviceId: '', mobileNumber: '' });
  const [sensors, setSensors] = useState({ cu: 0, cd: 0, pb: 0 });
  const [predictions, setPredictions] = useState([]);
  const [logs, setLogs] = useState([]);
  const [selectedLog, setSelectedLog] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!searchQuery) { setSearchResults([]); return; }
    const matches = Object.entries(SPECIES_REGISTRY).filter(([name, data]) => 
      data.targets.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) || 
      name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      data.sci.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(matches);
  }, [searchQuery]);

  const handleAuth = async (e, type) => {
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
      } else {
        setView('login');
      }
    } catch (err) { setError(err.message); }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSensors({ cu: 0, cd: 0, pb: 0 });
    setPredictions([]);
    setView('home');
  };
  
  const startHardwareTest = async () => {
    if (!currentUser) return;
    setIsTesting(true);
    setError(null);
    try {
      const res = await fetch(ESP_BACKEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deviceId: currentUser.deviceId, action: 'start_analysis' })
      });
      if (!res.ok) throw new Error("Hardware signaling failed. Check ESP32 connectivity.");
      setError("SIGNAL SENT: Hardware analysis initiated successfully.");
      setTimeout(() => setError(null), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsTesting(false);
    }
  };

  const extractResultFromDB = async () => {
    if (!currentUser) return;
    setIsSyncing(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/analyze-latest/${currentUser.deviceId}`);
      if (!res.ok) throw new Error("No hardware data packets found in cloud.");
      const data = await res.json();
      setSensors(data.sensors || { cu: 0, cd: 0, pb: 0 });
      setPredictions(data.recommendations || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setTimeout(() => setIsSyncing(false), 800);
    }
  };

  const fetchHistory = async () => {
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/logs/${currentUser.deviceId}`);
      if (!res.ok) throw new Error("Could not retrieve archives.");
      const data = await res.json();
      setLogs(Array.isArray(data) ? data : []);
      setView('logs');
    } catch (err) { 
      setError("Failed to fetch historical logs."); 
      setView('logs');
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-emerald-500 selection:text-slate-950 overflow-x-hidden">
      <Navbar 
        setView={setView} 
        view={view} 
        currentUser={currentUser} 
        onSearchClick={() => setIsSearchOpen(true)} 
        onLogout={handleLogout} 
      />
      
      <SearchOverlay 
        isOpen={isSearchOpen} 
        onClose={() => { setIsSearchOpen(false); setSearchQuery(''); }} 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        searchResults={searchResults} 
      />

      <div className="p-6 md:p-12">
        {view === 'home' && <HomeView />}
        
        {(view === 'login' || view === 'register') && (
          <AuthView 
            view={view} 
            setView={setView} 
            error={error} 
            authForm={authForm} 
            setAuthForm={setAuthForm} 
            handleAuth={handleAuth} 
          />
        )}
        
        {view === 'dashboard' && currentUser && (
          <DashboardView 
            currentUser={currentUser} 
            setView={setView} 
            extractResultFromDB={extractResultFromDB} 
            startHardwareTest={startHardwareTest}
            fetchHistory={fetchHistory} 
            isSyncing={isSyncing} 
            isTesting={isTesting}
            sensors={sensors} 
            predictions={predictions}
            error={error}
          />
        )}
        
        {view === 'logs' && (
          <LogsView 
            logs={logs} 
            setView={setView} 
            currentUser={currentUser} 
            setSelectedLog={setSelectedLog} 
          />
        )}

        {view === 'logDetail' && selectedLog && (
          <LogDetailView 
            selectedLog={selectedLog} 
            setView={setView} 
          />
        )}
      </div>
    </div>
  );
}