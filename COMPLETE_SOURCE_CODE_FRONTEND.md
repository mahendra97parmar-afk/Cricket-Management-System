# COMPLETE FRONTEND SOURCE CODE
## Cricket Management System

---

## Table of Contents
1. [Project Configuration Files](#1-project-configuration-files)
2. [Application Entry Point](#2-application-entry-point)
3. [Main App Component](#3-main-app-component)
4. [Global Styles](#4-global-styles)
5. [Shared Components](#5-shared-components)
6. [Page Components](#6-page-components)
7. [Utility & Hooks](#7-utility--hooks)
8. [Configuration Files](#8-configuration-files)

---

## 1. Project Configuration Files

### File: `package.json`
**Purpose:** Defines project dependencies, scripts, and metadata.

```json
{
  "name": "frontend",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "@hookform/resolvers": "^5.0.1",
    "@radix-ui/react-accordion": "^1.2.8",
    "@radix-ui/react-alert-dialog": "^1.1.11",
    "@radix-ui/react-aspect-ratio": "^1.1.4",
    "@radix-ui/react-avatar": "^1.1.7",
    "@radix-ui/react-checkbox": "^1.2.3",
    "@radix-ui/react-collapsible": "^1.1.8",
    "@radix-ui/react-context-menu": "^2.2.12",
    "@radix-ui/react-dialog": "^1.1.11",
    "@radix-ui/react-dropdown-menu": "^2.1.12",
    "@radix-ui/react-hover-card": "^1.1.11",
    "@radix-ui/react-label": "^2.1.4",
    "@radix-ui/react-menubar": "^1.1.12",
    "@radix-ui/react-navigation-menu": "^1.2.10",
    "@radix-ui/react-popover": "^1.1.11",
    "@radix-ui/react-progress": "^1.1.4",
    "@radix-ui/react-radio-group": "^1.3.4",
    "@radix-ui/react-scroll-area": "^1.2.6",
    "@radix-ui/react-select": "^2.2.2",
    "@radix-ui/react-separator": "^1.1.4",
    "@radix-ui/react-slider": "^1.3.2",
    "@radix-ui/react-slot": "^1.2.0",
    "@radix-ui/react-switch": "^1.2.2",
    "@radix-ui/react-tabs": "^1.1.9",
    "@radix-ui/react-toast": "^1.2.11",
    "@radix-ui/react-toggle": "^1.1.6",
    "@radix-ui/react-toggle-group": "^1.1.7",
    "@radix-ui/react-tooltip": "^1.2.4",
    "axios": "^1.8.4",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "cra-template": "1.2.0",
    "date-fns": "^4.1.0",
    "embla-carousel-react": "^8.6.0",
    "input-otp": "^1.4.2",
    "lucide-react": "^0.507.0",
    "next-themes": "^0.4.6",
    "react": "^19.0.0",
    "react-day-picker": "8.10.1",
    "react-dom": "^19.0.0",
    "react-hook-form": "^7.56.2",
    "react-resizable-panels": "^3.0.1",
    "react-router-dom": "^7.5.1",
    "react-scripts": "5.0.1",
    "recharts": "^3.6.0",
    "sonner": "^2.0.3",
    "tailwind-merge": "^3.2.0",
    "tailwindcss-animate": "^1.0.7",
    "vaul": "^1.1.2",
    "zod": "^3.24.4"
  },
  "scripts": {
    "start": "craco start",
    "build": "craco build",
    "test": "craco test"
  },
  "browserslist": {
    "production": [">0.2%", "not dead", "not op_mini all"],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  },
  "devDependencies": {
    "@babel/plugin-proposal-private-property-in-object": "^7.21.11",
    "@craco/craco": "^7.1.0",
    "autoprefixer": "^10.4.20",
    "eslint": "9.23.0",
    "eslint-plugin-import": "2.31.0",
    "eslint-plugin-jsx-a11y": "6.10.2",
    "eslint-plugin-react": "7.37.4",
    "eslint-plugin-react-hooks": "5.2.0",
    "globals": "15.15.0",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17"
  }
}
```

---

## 2. Application Entry Point

### File: `src/index.js`
**Purpose:** React application entry point. Mounts the root App component to the DOM.

```javascript
import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

---

## 3. Main App Component

### File: `src/App.js`
**Purpose:** Root component that sets up routing, layout (sidebar + main content), and the toast notification system.

```javascript
import React from 'react';
import '@/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import Sidebar from '@/components/Sidebar';
import Dashboard from '@/pages/Dashboard';
import Players from '@/pages/Players';
import Teams from '@/pages/Teams';
import Matches from '@/pages/Matches';
import Tournaments from '@/pages/Tournaments';
import Statistics from '@/pages/Statistics';

function App() {
  return (
    <div className="App dark">
      <BrowserRouter>
        <div className="flex min-h-screen bg-[#0A0A0A]">
          <Sidebar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/players" element={<Players />} />
              <Route path="/teams" element={<Teams />} />
              <Route path="/matches" element={<Matches />} />
              <Route path="/tournaments" element={<Tournaments />} />
              <Route path="/statistics" element={<Statistics />} />
            </Routes>
          </main>
        </div>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#141414',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff',
            },
          }}
        />
      </BrowserRouter>
    </div>
  );
}

export default App;
```

---

## 4. Global Styles

### File: `src/App.css`
**Purpose:** Global CSS resets, custom scrollbar styles, and input field normalization.

```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  height: 100%;
  overflow-x: hidden;
}

.App {
  min-height: 100vh;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #0A0A0A;
}

::-webkit-scrollbar-thumb {
  background: #888888;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555555;
}

/* Remove number input arrows */
input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type=number] {
  -moz-appearance: textfield;
}
```

### File: `src/index.css`
**Purpose:** Tailwind CSS base imports, CSS custom properties for light/dark themes, and custom animations.

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
    margin: 0;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
        "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans",
        "Helvetica Neue", sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

code {
    font-family:
        source-code-pro, Menlo, Monaco, Consolas, "Courier New", monospace;
}

@layer base {
    :root {
        --background: 0 0% 100%;
        --foreground: 0 0% 3.9%;
        --card: 0 0% 100%;
        --card-foreground: 0 0% 3.9%;
        --popover: 0 0% 100%;
        --popover-foreground: 0 0% 3.9%;
        --primary: 0 0% 9%;
        --primary-foreground: 0 0% 98%;
        --secondary: 0 0% 96.1%;
        --secondary-foreground: 0 0% 9%;
        --muted: 0 0% 96.1%;
        --muted-foreground: 0 0% 45.1%;
        --accent: 0 0% 96.1%;
        --accent-foreground: 0 0% 9%;
        --destructive: 0 84.2% 60.2%;
        --destructive-foreground: 0 0% 98%;
        --border: 0 0% 89.8%;
        --input: 0 0% 89.8%;
        --ring: 0 0% 3.9%;
        --chart-1: 12 76% 61%;
        --chart-2: 173 58% 39%;
        --chart-3: 197 37% 24%;
        --chart-4: 43 74% 66%;
        --chart-5: 27 87% 67%;
        --radius: 0.125rem;
    }
    .dark {
        --background: 0 0% 4%;
        --foreground: 0 0% 100%;
        --card: 0 0% 8%;
        --card-foreground: 0 0% 100%;
        --popover: 0 0% 8%;
        --popover-foreground: 0 0% 100%;
        --primary: 211 100% 50%;
        --primary-foreground: 0 0% 100%;
        --secondary: 0 0% 14.9%;
        --secondary-foreground: 0 0% 98%;
        --muted: 0 0% 14.9%;
        --muted-foreground: 0 0% 53.3%;
        --accent: 0 0% 14.9%;
        --accent-foreground: 0 0% 98%;
        --destructive: 0 62.8% 30.6%;
        --destructive-foreground: 0 0% 98%;
        --border: 0 0% 13%;
        --input: 0 0% 14.9%;
        --ring: 0 0% 83.1%;
        --chart-1: 220 70% 50%;
        --chart-2: 160 60% 45%;
        --chart-3: 30 80% 55%;
        --chart-4: 280 65% 60%;
        --chart-5: 340 75% 55%;
    }
}

@layer base {
    * {
        @apply border-border;
    }
    body {
        @apply bg-background text-foreground;
    }
}

@keyframes pulse-live {
    0%, 100% {
        opacity: 1;
    }
    50% {
        opacity: 0.5;
    }
}

.animate-pulse-live {
    animation: pulse-live 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

---

## 5. Shared Components

### File: `src/components/Sidebar.js`
**Purpose:** Navigation sidebar with responsive mobile menu. Highlights the active page and provides links to all sections.

```javascript
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Shield, Calendar, Trophy, BarChart3, Menu, X } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Players', href: '/players', icon: Users },
    { name: 'Teams', href: '/teams', icon: Shield },
    { name: 'Matches', href: '/matches', icon: Calendar },
    { name: 'Tournaments', href: '/tournaments', icon: Trophy },
    { name: 'Statistics', href: '/statistics', icon: BarChart3 },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile menu button */}
      <button
        data-testid="mobile-menu-button"
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#141414] border border-white/10 text-white"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 fixed lg:sticky top-0 left-0 h-screen w-64 bg-[#0A0A0A] border-r border-white/10 transition-all duration-200 ease-out z-40`}
      >
        <div className="p-6">
          <h1 className="font-heading text-2xl font-black tracking-tighter uppercase text-white">
            CRICKET
            <span className="text-[#007AFF] block">MANAGER</span>
          </h1>
        </div>

        <nav className="px-3 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                data-testid={`nav-${item.name.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-3 text-sm font-medium tracking-wide
                  transition-all duration-200 ease-out
                  ${
                    isActive(item.href)
                      ? 'bg-[#007AFF] text-white border-l-2 border-[#007AFF]'
                      : 'text-[#888888] hover:bg-white/5 hover:text-white border-l-2 border-transparent'
                  }
                `}
              >
                <Icon size={20} />
                <span className="uppercase tracking-wider text-xs font-bold">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
```

---

## 6. Page Components

### File: `src/pages/Dashboard.js`
**Purpose:** Main dashboard displaying key statistics (total players, teams, matches, live matches), top batsmen and bowlers charts (using Recharts), and recent match results.

```javascript
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Activity, Users, Shield, Calendar, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await axios.get(`${API}/stats/dashboard`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-[#888888]">Loading...</div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Players', value: stats?.total_players || 0, icon: Users, color: '#007AFF' },
    { label: 'Total Teams', value: stats?.total_teams || 0, icon: Shield, color: '#34C759' },
    { label: 'Total Matches', value: stats?.total_matches || 0, icon: Calendar, color: '#FF9500' },
    { label: 'Live Matches', value: stats?.live_matches || 0, icon: Activity, color: '#FF3B30' },
  ];

  const topBatsmenData = stats?.top_batsmen?.map(player => ({
    name: player.name.split(' ')[0],
    runs: player.stats?.runs || 0
  })) || [];

  const topBowlersData = stats?.top_bowlers?.map(player => ({
    name: player.name.split(' ')[0],
    wickets: player.stats?.wickets || 0
  })) || [];

  return (
    <div className="min-h-screen bg-[#0A0A0A] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading text-4xl sm:text-5xl tracking-tighter uppercase font-black text-white">
          DASHBOARD
        </h1>
        <p className="text-sm text-[#888888] mt-2 tracking-wide">
          Cricket Management System Overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              data-testid={`stat-card-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
              className="bg-[#141414] border border-white/10 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <Icon size={24} style={{ color: stat.color }} />
                {stat.label === 'Live Matches' && stat.value > 0 && (
                  <span className="px-2 py-1 text-xs font-bold bg-[#FF3B30]/20 text-[#FF3B30] border border-[#FF3B30]/50 animate-pulse-live uppercase tracking-wider">
                    LIVE
                  </span>
                )}
              </div>
              <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#888888]">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-8">
        {/* Top Batsmen */}
        <div className="bg-[#141414] border border-white/10 p-6">
          <h2 className="font-heading text-2xl sm:text-3xl tracking-tight uppercase font-bold text-white mb-6">
            TOP BATSMEN
          </h2>
          {topBatsmenData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={topBatsmenData}>
                <XAxis dataKey="name" stroke="#888888" style={{ fontSize: '12px' }} />
                <YAxis stroke="#888888" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#141414',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '0',
                    color: '#fff'
                  }}
                />
                <Bar dataKey="runs" fill="#007AFF" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[250px] text-[#888888]">
              No data available
            </div>
          )}
        </div>

        {/* Top Bowlers */}
        <div className="bg-[#141414] border border-white/10 p-6">
          <h2 className="font-heading text-2xl sm:text-3xl tracking-tight uppercase font-bold text-white mb-6">
            TOP BOWLERS
          </h2>
          {topBowlersData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={topBowlersData}>
                <XAxis dataKey="name" stroke="#888888" style={{ fontSize: '12px' }} />
                <YAxis stroke="#888888" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#141414',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '0',
                    color: '#fff'
                  }}
                />
                <Bar dataKey="wickets" fill="#34C759" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[250px] text-[#888888]">
              No data available
            </div>
          )}
        </div>
      </div>

      {/* Recent Matches */}
      <div className="bg-[#141414] border border-white/10 p-6">
        <h2 className="font-heading text-2xl sm:text-3xl tracking-tight uppercase font-bold text-white mb-6">
          RECENT MATCHES
        </h2>
        {stats?.recent_matches && stats.recent_matches.length > 0 ? (
          <div className="space-y-2">
            {stats.recent_matches.map((match, index) => (
              <div
                key={index}
                data-testid={`recent-match-${index}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-white/10 hover:bg-white/5 transition-all duration-200"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <span className="font-bold text-white">{match.team1_name}</span>
                    <span className="text-[#888888]">vs</span>
                    <span className="font-bold text-white">{match.team2_name}</span>
                  </div>
                  <div className="text-sm text-[#888888]">{match.venue}</div>
                </div>
                <div className="mt-2 sm:mt-0 text-right">
                  <div className="text-sm font-bold text-[#34C759] mb-1">
                    {match.winner_name ? `Winner: ${match.winner_name}` : 'In Progress'}
                  </div>
                  <div className="text-xs text-[#888888]">
                    {new Date(match.match_date).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center py-12 text-[#888888]">
            No recent matches
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
```

---

### File: `src/pages/Players.js`
**Purpose:** Full CRUD interface for managing cricket players. Includes search/filter, add/edit dialog, delete confirmation, role-based color badges, and player statistics display.

```javascript
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Players = () => {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    role: 'batsman',
    team_id: '',
    age: ''
  });

  useEffect(() => {
    fetchPlayers();
    fetchTeams();
  }, []);

  const fetchPlayers = async () => {
    try {
      const response = await axios.get(`${API}/players`);
      setPlayers(response.data);
    } catch (error) {
      console.error('Error fetching players:', error);
      toast.error('Failed to fetch players');
    } finally {
      setLoading(false);
    }
  };

  const fetchTeams = async () => {
    try {
      const response = await axios.get(`${API}/teams`);
      setTeams(response.data);
    } catch (error) {
      console.error('Error fetching teams:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        role: formData.role,
        team_id: formData.team_id || null,
        age: formData.age ? parseInt(formData.age) : null
      };

      if (editingPlayer) {
        await axios.put(`${API}/players/${editingPlayer.id}`, payload);
        toast.success('Player updated successfully');
      } else {
        await axios.post(`${API}/players`, payload);
        toast.success('Player created successfully');
      }

      fetchPlayers();
      resetForm();
    } catch (error) {
      console.error('Error saving player:', error);
      toast.error('Failed to save player');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this player?')) {
      try {
        await axios.delete(`${API}/players/${id}`);
        toast.success('Player deleted successfully');
        fetchPlayers();
      } catch (error) {
        console.error('Error deleting player:', error);
        toast.error('Failed to delete player');
      }
    }
  };

  const handleEdit = (player) => {
    setEditingPlayer(player);
    setFormData({
      name: player.name,
      role: player.role,
      team_id: player.team_id || '',
      age: player.age ? player.age.toString() : ''
    });
    setIsAddOpen(true);
  };

  const resetForm = () => {
    setFormData({ name: '', role: 'batsman', team_id: '', age: '' });
    setEditingPlayer(null);
    setIsAddOpen(false);
  };

  const filteredPlayers = players.filter(player =>
    player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    player.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (player.team_name && player.team_name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'batsman': return 'bg-[#007AFF]/20 text-[#007AFF] border-[#007AFF]/50';
      case 'bowler': return 'bg-[#34C759]/20 text-[#34C759] border-[#34C759]/50';
      case 'all-rounder': return 'bg-[#FF9500]/20 text-[#FF9500] border-[#FF9500]/50';
      case 'wicket-keeper': return 'bg-[#FF3B30]/20 text-[#FF3B30] border-[#FF3B30]/50';
      default: return 'bg-white/10 text-white border-white/20';
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="font-heading text-4xl sm:text-5xl tracking-tighter uppercase font-black text-white">
            PLAYERS
          </h1>
          <p className="text-sm text-[#888888] mt-2 tracking-wide">Manage cricket players</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={(open) => { if (!open) resetForm(); setIsAddOpen(open); }}>
          <DialogTrigger asChild>
            <Button
              data-testid="add-player-button"
              className="bg-[#007AFF] hover:bg-[#005bb5] text-white px-6 py-3 font-bold uppercase tracking-wider text-xs transition-all duration-200"
            >
              <Plus size={16} className="mr-2" />
              Add Player
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#141414] border border-white/10 text-white">
            <DialogHeader>
              <DialogTitle className="font-heading text-2xl uppercase font-bold">
                {editingPlayer ? 'Edit Player' : 'Add New Player'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Name</Label>
                <Input
                  data-testid="player-name-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-[#0A0A0A] border-white/10 text-white mt-2"
                  required
                />
              </div>
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Role</Label>
                <Select
                  value={formData.role}
                  onValueChange={(value) => setFormData({ ...formData, role: value })}
                >
                  <SelectTrigger data-testid="player-role-select" className="bg-[#0A0A0A] border-white/10 text-white mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#141414] border-white/10 text-white">
                    <SelectItem value="batsman">Batsman</SelectItem>
                    <SelectItem value="bowler">Bowler</SelectItem>
                    <SelectItem value="all-rounder">All-Rounder</SelectItem>
                    <SelectItem value="wicket-keeper">Wicket Keeper</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Team</Label>
                <Select
                  value={formData.team_id}
                  onValueChange={(value) => setFormData({ ...formData, team_id: value })}
                >
                  <SelectTrigger data-testid="player-team-select" className="bg-[#0A0A0A] border-white/10 text-white mt-2">
                    <SelectValue placeholder="Select team (optional)" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#141414] border-white/10 text-white">
                    <SelectItem value="none">No Team</SelectItem>
                    {teams.map((team) => (
                      <SelectItem key={team.id} value={team.id}>{team.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Age</Label>
                <Input
                  data-testid="player-age-input"
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="bg-[#0A0A0A] border-white/10 text-white mt-2"
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button
                  type="submit"
                  data-testid="submit-player-button"
                  className="bg-[#007AFF] hover:bg-[#005bb5] text-white flex-1 font-bold uppercase tracking-wider text-xs"
                >
                  {editingPlayer ? 'Update' : 'Create'}
                </Button>
                <Button
                  type="button"
                  onClick={resetForm}
                  className="bg-white/10 hover:bg-white/20 text-white flex-1 font-bold uppercase tracking-wider text-xs"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#888888]" size={20} />
          <Input
            data-testid="search-players-input"
            placeholder="Search players..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-[#141414] border-white/10 text-white"
          />
        </div>
      </div>

      {/* Players Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-[#888888]">Loading...</div>
        </div>
      ) : filteredPlayers.length === 0 ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <p className="text-[#888888] mb-4">No players found</p>
            <Button
              onClick={() => setIsAddOpen(true)}
              className="bg-[#007AFF] hover:bg-[#005bb5] text-white"
            >
              Add Your First Player
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPlayers.map((player) => (
            <div
              key={player.id}
              data-testid={`player-card-${player.id}`}
              className="bg-[#141414] border border-white/10 p-6 hover:bg-white/5 transition-all duration-200"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-heading text-xl font-bold text-white uppercase tracking-tight">
                    {player.name}
                  </h3>
                  <p className="text-sm text-[#888888] mt-1">{player.team_name || 'No Team'}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    data-testid={`edit-player-${player.id}`}
                    onClick={() => handleEdit(player)}
                    className="p-2 hover:bg-white/10 transition-all duration-200 text-[#007AFF]"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    data-testid={`delete-player-${player.id}`}
                    onClick={() => handleDelete(player.id)}
                    className="p-2 hover:bg-white/10 transition-all duration-200 text-[#FF3B30]"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#888888]">Role</span>
                  <span className={`px-2 py-1 text-xs font-bold border uppercase tracking-wider ${getRoleBadgeColor(player.role)}`}>
                    {player.role}
                  </span>
                </div>
                {player.age && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#888888]">Age</span>
                    <span className="text-white font-bold">{player.age}</span>
                  </div>
                )}
                <div className="border-t border-white/10 pt-3 mt-3">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-lg font-black text-white">{player.stats?.runs || 0}</div>
                      <div className="text-xs text-[#888888] uppercase tracking-wider">Runs</div>
                    </div>
                    <div>
                      <div className="text-lg font-black text-white">{player.stats?.wickets || 0}</div>
                      <div className="text-xs text-[#888888] uppercase tracking-wider">Wickets</div>
                    </div>
                    <div>
                      <div className="text-lg font-black text-white">{player.stats?.matches || 0}</div>
                      <div className="text-xs text-[#888888] uppercase tracking-wider">Matches</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Players;
```

---

### File: `src/pages/Teams.js`
**Purpose:** Full CRUD interface for cricket teams. Supports creating teams, assigning captains, viewing squad rosters, and adding players to teams via dialog.

```javascript
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2, Search, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Teams = () => {
  const [teams, setTeams] = useState([]);
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [isAddPlayerOpen, setIsAddPlayerOpen] = useState(false);
  const [selectedPlayerId, setSelectedPlayerId] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    captain_id: ''
  });

  useEffect(() => {
    fetchTeams();
    fetchPlayers();
  }, []);

  const fetchTeams = async () => {
    try {
      const response = await axios.get(`${API}/teams`);
      setTeams(response.data);
    } catch (error) {
      console.error('Error fetching teams:', error);
      toast.error('Failed to fetch teams');
    } finally {
      setLoading(false);
    }
  };

  const fetchPlayers = async () => {
    try {
      const response = await axios.get(`${API}/players`);
      setPlayers(response.data);
    } catch (error) {
      console.error('Error fetching players:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        captain_id: formData.captain_id || null
      };

      if (editingTeam) {
        await axios.put(`${API}/teams/${editingTeam.id}`, payload);
        toast.success('Team updated successfully');
      } else {
        await axios.post(`${API}/teams`, payload);
        toast.success('Team created successfully');
      }

      fetchTeams();
      resetForm();
    } catch (error) {
      console.error('Error saving team:', error);
      toast.error('Failed to save team');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this team?')) {
      try {
        await axios.delete(`${API}/teams/${id}`);
        toast.success('Team deleted successfully');
        fetchTeams();
      } catch (error) {
        console.error('Error deleting team:', error);
        toast.error('Failed to delete team');
      }
    }
  };

  const handleEdit = (team) => {
    setEditingTeam(team);
    setFormData({
      name: team.name,
      captain_id: team.captain_id || ''
    });
    setIsAddOpen(true);
  };

  const handleAddPlayerToTeam = async () => {
    if (!selectedPlayerId || !selectedTeam) return;

    try {
      await axios.post(`${API}/teams/${selectedTeam.id}/players/${selectedPlayerId}`);
      toast.success('Player added to team successfully');
      fetchTeams();
      fetchPlayers();
      setIsAddPlayerOpen(false);
      setSelectedPlayerId('');
    } catch (error) {
      console.error('Error adding player to team:', error);
      toast.error('Failed to add player to team');
    }
  };

  const resetForm = () => {
    setFormData({ name: '', captain_id: '' });
    setEditingTeam(null);
    setIsAddOpen(false);
  };

  const filteredTeams = teams.filter(team =>
    team.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTeamPlayers = (team) => {
    return players.filter(player => team.player_ids?.includes(player.id));
  };

  const getAvailablePlayers = () => {
    if (!selectedTeam) return [];
    return players.filter(player => !selectedTeam.player_ids?.includes(player.id));
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="font-heading text-4xl sm:text-5xl tracking-tighter uppercase font-black text-white">
            TEAMS
          </h1>
          <p className="text-sm text-[#888888] mt-2 tracking-wide">Manage cricket teams</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={(open) => { if (!open) resetForm(); setIsAddOpen(open); }}>
          <DialogTrigger asChild>
            <Button
              data-testid="add-team-button"
              className="bg-[#007AFF] hover:bg-[#005bb5] text-white px-6 py-3 font-bold uppercase tracking-wider text-xs transition-all duration-200"
            >
              <Plus size={16} className="mr-2" />
              Add Team
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#141414] border border-white/10 text-white">
            <DialogHeader>
              <DialogTitle className="font-heading text-2xl uppercase font-bold">
                {editingTeam ? 'Edit Team' : 'Add New Team'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Team Name</Label>
                <Input
                  data-testid="team-name-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-[#0A0A0A] border-white/10 text-white mt-2"
                  required
                />
              </div>
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Captain</Label>
                <Select
                  value={formData.captain_id}
                  onValueChange={(value) => setFormData({ ...formData, captain_id: value })}
                >
                  <SelectTrigger data-testid="team-captain-select" className="bg-[#0A0A0A] border-white/10 text-white mt-2">
                    <SelectValue placeholder="Select captain (optional)" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#141414] border-white/10 text-white">
                    <SelectItem value="none">No Captain</SelectItem>
                    {players.map((player) => (
                      <SelectItem key={player.id} value={player.id}>{player.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2 pt-4">
                <Button
                  type="submit"
                  data-testid="submit-team-button"
                  className="bg-[#007AFF] hover:bg-[#005bb5] text-white flex-1 font-bold uppercase tracking-wider text-xs"
                >
                  {editingTeam ? 'Update' : 'Create'}
                </Button>
                <Button
                  type="button"
                  onClick={resetForm}
                  className="bg-white/10 hover:bg-white/20 text-white flex-1 font-bold uppercase tracking-wider text-xs"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#888888]" size={20} />
          <Input
            data-testid="search-teams-input"
            placeholder="Search teams..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-[#141414] border-white/10 text-white"
          />
        </div>
      </div>

      {/* Teams Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-[#888888]">Loading...</div>
        </div>
      ) : filteredTeams.length === 0 ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <p className="text-[#888888] mb-4">No teams found</p>
            <Button
              onClick={() => setIsAddOpen(true)}
              className="bg-[#007AFF] hover:bg-[#005bb5] text-white"
            >
              Add Your First Team
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredTeams.map((team) => {
            const teamPlayers = getTeamPlayers(team);
            return (
              <div
                key={team.id}
                data-testid={`team-card-${team.id}`}
                className="bg-[#141414] border border-white/10 p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-white uppercase tracking-tight">
                      {team.name}
                    </h3>
                    {team.captain_name && (
                      <p className="text-sm text-[#888888] mt-1">Captain: {team.captain_name}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      data-testid={`edit-team-${team.id}`}
                      onClick={() => handleEdit(team)}
                      className="p-2 hover:bg-white/10 transition-all duration-200 text-[#007AFF]"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      data-testid={`delete-team-${team.id}`}
                      onClick={() => handleDelete(team.id)}
                      className="p-2 hover:bg-white/10 transition-all duration-200 text-[#FF3B30]"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Team Stats */}
                <div className="grid grid-cols-4 gap-4 mb-4 pb-4 border-b border-white/10">
                  <div className="text-center">
                    <div className="text-xl font-black text-white">{teamPlayers.length}</div>
                    <div className="text-xs text-[#888888] uppercase tracking-wider">Players</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-black text-white">{team.matches_played || 0}</div>
                    <div className="text-xs text-[#888888] uppercase tracking-wider">Matches</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-black text-[#34C759]">{team.wins || 0}</div>
                    <div className="text-xs text-[#888888] uppercase tracking-wider">Wins</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-black text-[#FF3B30]">{team.losses || 0}</div>
                    <div className="text-xs text-[#888888] uppercase tracking-wider">Losses</div>
                  </div>
                </div>

                {/* Players List */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-xs uppercase tracking-wider font-bold text-[#888888]">Squad</h4>
                    <button
                      data-testid={`add-player-to-team-${team.id}`}
                      onClick={() => {
                        setSelectedTeam(team);
                        setIsAddPlayerOpen(true);
                      }}
                      className="text-[#007AFF] hover:text-[#005bb5] transition-all duration-200"
                    >
                      <UserPlus size={16} />
                    </button>
                  </div>
                  {teamPlayers.length > 0 ? (
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {teamPlayers.map((player) => (
                        <div key={player.id} className="flex justify-between items-center p-2 bg-[#0A0A0A] border border-white/10">
                          <span className="text-white text-sm font-medium">{player.name}</span>
                          <span className="text-xs text-[#888888] uppercase tracking-wider">{player.role}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[#888888] text-sm text-center py-4">No players in squad</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Player to Team Dialog */}
      <Dialog open={isAddPlayerOpen} onOpenChange={setIsAddPlayerOpen}>
        <DialogContent className="bg-[#141414] border border-white/10 text-white">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl uppercase font-bold">
              Add Player to {selectedTeam?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Select Player</Label>
              <Select value={selectedPlayerId} onValueChange={setSelectedPlayerId}>
                <SelectTrigger data-testid="select-player-for-team" className="bg-[#0A0A0A] border-white/10 text-white mt-2">
                  <SelectValue placeholder="Choose a player" />
                </SelectTrigger>
                <SelectContent className="bg-[#141414] border-white/10 text-white">
                  {getAvailablePlayers().map((player) => (
                    <SelectItem key={player.id} value={player.id}>
                      {player.name} ({player.role})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleAddPlayerToTeam}
                data-testid="confirm-add-player-to-team"
                disabled={!selectedPlayerId}
                className="bg-[#007AFF] hover:bg-[#005bb5] text-white flex-1 font-bold uppercase tracking-wider text-xs"
              >
                Add Player
              </Button>
              <Button
                onClick={() => {
                  setIsAddPlayerOpen(false);
                  setSelectedPlayerId('');
                }}
                className="bg-white/10 hover:bg-white/20 text-white flex-1 font-bold uppercase tracking-wider text-xs"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Teams;
```

---

### File: `src/pages/Matches.js`
**Purpose:** Full match management with scheduling, live score updates, and result tracking. Includes match creation dialog, score update dialog with per-team runs/wickets/overs, status badges, and winner selection.

```javascript
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2, Search, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingMatch, setEditingMatch] = useState(null);
  const [isScoreOpen, setIsScoreOpen] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [formData, setFormData] = useState({
    team1_id: '',
    team2_id: '',
    venue: '',
    match_date: ''
  });
  const [scoreData, setScoreData] = useState({
    status: 'scheduled',
    team1_score: { runs: 0, wickets: 0, overs: 0 },
    team2_score: { runs: 0, wickets: 0, overs: 0 },
    winner_id: ''
  });

  useEffect(() => {
    fetchMatches();
    fetchTeams();
  }, []);

  const fetchMatches = async () => {
    try {
      const response = await axios.get(`${API}/matches`);
      setMatches(response.data);
    } catch (error) {
      console.error('Error fetching matches:', error);
      toast.error('Failed to fetch matches');
    } finally {
      setLoading(false);
    }
  };

  const fetchTeams = async () => {
    try {
      const response = await axios.get(`${API}/teams`);
      setTeams(response.data);
    } catch (error) {
      console.error('Error fetching teams:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        team1_id: formData.team1_id,
        team2_id: formData.team2_id,
        venue: formData.venue,
        match_date: new Date(formData.match_date).toISOString()
      };

      if (editingMatch) {
        await axios.put(`${API}/matches/${editingMatch.id}`, payload);
        toast.success('Match updated successfully');
      } else {
        await axios.post(`${API}/matches`, payload);
        toast.success('Match created successfully');
      }

      fetchMatches();
      resetForm();
    } catch (error) {
      console.error('Error saving match:', error);
      toast.error('Failed to save match');
    }
  };

  const handleUpdateScore = async () => {
    try {
      await axios.put(`${API}/matches/${selectedMatch.id}`, {
        status: scoreData.status,
        team1_score: scoreData.team1_score,
        team2_score: scoreData.team2_score,
        winner_id: scoreData.winner_id || null
      });
      toast.success('Score updated successfully');
      fetchMatches();
      setIsScoreOpen(false);
    } catch (error) {
      console.error('Error updating score:', error);
      toast.error('Failed to update score');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this match?')) {
      try {
        await axios.delete(`${API}/matches/${id}`);
        toast.success('Match deleted successfully');
        fetchMatches();
      } catch (error) {
        console.error('Error deleting match:', error);
        toast.error('Failed to delete match');
      }
    }
  };

  const handleEdit = (match) => {
    setEditingMatch(match);
    setFormData({
      team1_id: match.team1_id,
      team2_id: match.team2_id,
      venue: match.venue,
      match_date: new Date(match.match_date).toISOString().slice(0, 16)
    });
    setIsAddOpen(true);
  };

  const handleOpenScore = (match) => {
    setSelectedMatch(match);
    setScoreData({
      status: match.status,
      team1_score: match.team1_score || { runs: 0, wickets: 0, overs: 0 },
      team2_score: match.team2_score || { runs: 0, wickets: 0, overs: 0 },
      winner_id: match.winner_id || ''
    });
    setIsScoreOpen(true);
  };

  const resetForm = () => {
    setFormData({ team1_id: '', team2_id: '', venue: '', match_date: '' });
    setEditingMatch(null);
    setIsAddOpen(false);
  };

  const filteredMatches = matches.filter(match =>
    match.team1_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    match.team2_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    match.venue.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'live':
        return 'bg-[#FF3B30]/20 text-[#FF3B30] border-[#FF3B30]/50 animate-pulse-live';
      case 'completed':
        return 'bg-[#34C759]/20 text-[#34C759] border-[#34C759]/50';
      default:
        return 'bg-[#007AFF]/20 text-[#007AFF] border-[#007AFF]/50';
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="font-heading text-4xl sm:text-5xl tracking-tighter uppercase font-black text-white">
            MATCHES
          </h1>
          <p className="text-sm text-[#888888] mt-2 tracking-wide">Schedule and manage matches</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={(open) => { if (!open) resetForm(); setIsAddOpen(open); }}>
          <DialogTrigger asChild>
            <Button
              data-testid="add-match-button"
              className="bg-[#007AFF] hover:bg-[#005bb5] text-white px-6 py-3 font-bold uppercase tracking-wider text-xs transition-all duration-200"
            >
              <Plus size={16} className="mr-2" />
              Schedule Match
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#141414] border border-white/10 text-white">
            <DialogHeader>
              <DialogTitle className="font-heading text-2xl uppercase font-bold">
                {editingMatch ? 'Edit Match' : 'Schedule New Match'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Team 1</Label>
                <Select
                  value={formData.team1_id}
                  onValueChange={(value) => setFormData({ ...formData, team1_id: value })}
                >
                  <SelectTrigger data-testid="match-team1-select" className="bg-[#0A0A0A] border-white/10 text-white mt-2">
                    <SelectValue placeholder="Select team 1" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#141414] border-white/10 text-white">
                    {teams.map((team) => (
                      <SelectItem key={team.id} value={team.id}>{team.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Team 2</Label>
                <Select
                  value={formData.team2_id}
                  onValueChange={(value) => setFormData({ ...formData, team2_id: value })}
                >
                  <SelectTrigger data-testid="match-team2-select" className="bg-[#0A0A0A] border-white/10 text-white mt-2">
                    <SelectValue placeholder="Select team 2" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#141414] border-white/10 text-white">
                    {teams.map((team) => (
                      <SelectItem key={team.id} value={team.id}>{team.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Venue</Label>
                <Input
                  data-testid="match-venue-input"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  className="bg-[#0A0A0A] border-white/10 text-white mt-2"
                  required
                  placeholder="e.g., Eden Gardens, Kolkata"
                />
              </div>
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Match Date & Time</Label>
                <Input
                  data-testid="match-date-input"
                  type="datetime-local"
                  value={formData.match_date}
                  onChange={(e) => setFormData({ ...formData, match_date: e.target.value })}
                  className="bg-[#0A0A0A] border-white/10 text-white mt-2"
                  required
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button
                  type="submit"
                  data-testid="submit-match-button"
                  className="bg-[#007AFF] hover:bg-[#005bb5] text-white flex-1 font-bold uppercase tracking-wider text-xs"
                >
                  {editingMatch ? 'Update' : 'Schedule'}
                </Button>
                <Button
                  type="button"
                  onClick={resetForm}
                  className="bg-white/10 hover:bg-white/20 text-white flex-1 font-bold uppercase tracking-wider text-xs"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#888888]" size={20} />
          <Input
            data-testid="search-matches-input"
            placeholder="Search matches..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-[#141414] border-white/10 text-white"
          />
        </div>
      </div>

      {/* Matches List */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-[#888888]">Loading...</div>
        </div>
      ) : filteredMatches.length === 0 ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <p className="text-[#888888] mb-4">No matches found</p>
            <Button
              onClick={() => setIsAddOpen(true)}
              className="bg-[#007AFF] hover:bg-[#005bb5] text-white"
            >
              Schedule Your First Match
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMatches.map((match) => (
            <div
              key={match.id}
              data-testid={`match-card-${match.id}`}
              className="bg-[#141414] border border-white/10 p-6 hover:bg-white/5 transition-all duration-200"
            >
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-2 py-1 text-xs font-bold border uppercase tracking-wider ${getStatusBadge(match.status)}`}>
                      {match.status}
                    </span>
                    <span className="text-xs text-[#888888]">
                      <CalendarIcon size={14} className="inline mr-1" />
                      {new Date(match.match_date).toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <div className="text-right md:text-right">
                      <div className="font-heading text-xl font-bold text-white uppercase">
                        {match.team1_name}
                      </div>
                      {match.status !== 'scheduled' && (
                        <div className="text-2xl font-black text-[#007AFF] mt-1">
                          {match.team1_score.runs}/{match.team1_score.wickets}
                          <span className="text-sm text-[#888888] ml-2">({match.team1_score.overs} ov)</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="text-center">
                      <div className="text-[#888888] font-bold text-sm">VS</div>
                    </div>
                    
                    <div className="text-left md:text-left">
                      <div className="font-heading text-xl font-bold text-white uppercase">
                        {match.team2_name}
                      </div>
                      {match.status !== 'scheduled' && (
                        <div className="text-2xl font-black text-[#007AFF] mt-1">
                          {match.team2_score.runs}/{match.team2_score.wickets}
                          <span className="text-sm text-[#888888] ml-2">({match.team2_score.overs} ov)</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="mt-3 text-sm text-[#888888]">
                    <span className="font-bold">Venue:</span> {match.venue}
                  </div>
                  
                  {match.winner_name && (
                    <div className="mt-2 text-sm font-bold text-[#34C759]">
                      Winner: {match.winner_name}
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Button
                    data-testid={`update-score-${match.id}`}
                    onClick={() => handleOpenScore(match)}
                    className="bg-[#34C759] hover:bg-[#2da54a] text-white font-bold uppercase tracking-wider text-xs"
                  >
                    Update Score
                  </Button>
                  <button
                    data-testid={`edit-match-${match.id}`}
                    onClick={() => handleEdit(match)}
                    className="p-2 hover:bg-white/10 transition-all duration-200 text-[#007AFF]"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    data-testid={`delete-match-${match.id}`}
                    onClick={() => handleDelete(match.id)}
                    className="p-2 hover:bg-white/10 transition-all duration-200 text-[#FF3B30]"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Update Score Dialog */}
      <Dialog open={isScoreOpen} onOpenChange={setIsScoreOpen}>
        <DialogContent className="bg-[#141414] border border-white/10 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl uppercase font-bold">
              Update Match Score
            </DialogTitle>
          </DialogHeader>
          {selectedMatch && (
            <div className="space-y-4">
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Match Status</Label>
                <Select value={scoreData.status} onValueChange={(value) => setScoreData({ ...scoreData, status: value })}>
                  <SelectTrigger data-testid="match-status-select" className="bg-[#0A0A0A] border-white/10 text-white mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#141414] border-white/10 text-white">
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="live">Live</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Team 1 Score */}
              <div className="border border-white/10 p-4">
                <h3 className="font-bold text-white mb-3">{selectedMatch.team1_name}</h3>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Runs</Label>
                    <Input type="number" value={scoreData.team1_score.runs}
                      onChange={(e) => setScoreData({
                        ...scoreData,
                        team1_score: { ...scoreData.team1_score, runs: parseInt(e.target.value) || 0 }
                      })}
                      className="bg-[#0A0A0A] border-white/10 text-white mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Wickets</Label>
                    <Input type="number" value={scoreData.team1_score.wickets}
                      onChange={(e) => setScoreData({
                        ...scoreData,
                        team1_score: { ...scoreData.team1_score, wickets: parseInt(e.target.value) || 0 }
                      })}
                      className="bg-[#0A0A0A] border-white/10 text-white mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Overs</Label>
                    <Input type="number" step="0.1" value={scoreData.team1_score.overs}
                      onChange={(e) => setScoreData({
                        ...scoreData,
                        team1_score: { ...scoreData.team1_score, overs: parseFloat(e.target.value) || 0 }
                      })}
                      className="bg-[#0A0A0A] border-white/10 text-white mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Team 2 Score */}
              <div className="border border-white/10 p-4">
                <h3 className="font-bold text-white mb-3">{selectedMatch.team2_name}</h3>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Runs</Label>
                    <Input type="number" value={scoreData.team2_score.runs}
                      onChange={(e) => setScoreData({
                        ...scoreData,
                        team2_score: { ...scoreData.team2_score, runs: parseInt(e.target.value) || 0 }
                      })}
                      className="bg-[#0A0A0A] border-white/10 text-white mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Wickets</Label>
                    <Input type="number" value={scoreData.team2_score.wickets}
                      onChange={(e) => setScoreData({
                        ...scoreData,
                        team2_score: { ...scoreData.team2_score, wickets: parseInt(e.target.value) || 0 }
                      })}
                      className="bg-[#0A0A0A] border-white/10 text-white mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Overs</Label>
                    <Input type="number" step="0.1" value={scoreData.team2_score.overs}
                      onChange={(e) => setScoreData({
                        ...scoreData,
                        team2_score: { ...scoreData.team2_score, overs: parseFloat(e.target.value) || 0 }
                      })}
                      className="bg-[#0A0A0A] border-white/10 text-white mt-1"
                    />
                  </div>
                </div>
              </div>

              {scoreData.status === 'completed' && (
                <div>
                  <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Winner</Label>
                  <Select value={scoreData.winner_id} onValueChange={(value) => setScoreData({ ...scoreData, winner_id: value })}>
                    <SelectTrigger className="bg-[#0A0A0A] border-white/10 text-white mt-2">
                      <SelectValue placeholder="Select winner" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#141414] border-white/10 text-white">
                      <SelectItem value={selectedMatch.team1_id}>{selectedMatch.team1_name}</SelectItem>
                      <SelectItem value={selectedMatch.team2_id}>{selectedMatch.team2_name}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="flex gap-2 pt-4">
                <Button onClick={handleUpdateScore}
                  className="bg-[#007AFF] hover:bg-[#005bb5] text-white flex-1 font-bold uppercase tracking-wider text-xs"
                >
                  Save Score
                </Button>
                <Button onClick={() => setIsScoreOpen(false)}
                  className="bg-white/10 hover:bg-white/20 text-white flex-1 font-bold uppercase tracking-wider text-xs"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Matches;
```

---

### File: `src/pages/Tournaments.js`
**Purpose:** Tournament management page with creation dialog and status badges (Upcoming/Ongoing/Completed). Displays tournament cards with dates and match counts.

```javascript
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Tournaments = () => {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    start_date: '',
    end_date: ''
  });

  useEffect(() => {
    fetchTournaments();
  }, []);

  const fetchTournaments = async () => {
    try {
      const response = await axios.get(`${API}/tournaments`);
      setTournaments(response.data);
    } catch (error) {
      console.error('Error fetching tournaments:', error);
      toast.error('Failed to fetch tournaments');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        start_date: new Date(formData.start_date).toISOString(),
        end_date: new Date(formData.end_date).toISOString()
      };

      await axios.post(`${API}/tournaments`, payload);
      toast.success('Tournament created successfully');
      fetchTournaments();
      resetForm();
    } catch (error) {
      console.error('Error saving tournament:', error);
      toast.error('Failed to save tournament');
    }
  };

  const resetForm = () => {
    setFormData({ name: '', start_date: '', end_date: '' });
    setIsAddOpen(false);
  };

  const getStatusBadge = (tournament) => {
    const now = new Date();
    const start = new Date(tournament.start_date);
    const end = new Date(tournament.end_date);

    if (now < start) {
      return { label: 'Upcoming', color: 'bg-[#007AFF]/20 text-[#007AFF] border-[#007AFF]/50' };
    } else if (now >= start && now <= end) {
      return { label: 'Ongoing', color: 'bg-[#34C759]/20 text-[#34C759] border-[#34C759]/50' };
    } else {
      return { label: 'Completed', color: 'bg-[#888888]/20 text-[#888888] border-[#888888]/50' };
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="font-heading text-4xl sm:text-5xl tracking-tighter uppercase font-black text-white">
            TOURNAMENTS
          </h1>
          <p className="text-sm text-[#888888] mt-2 tracking-wide">Manage cricket tournaments</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={(open) => { if (!open) resetForm(); setIsAddOpen(open); }}>
          <DialogTrigger asChild>
            <Button
              data-testid="add-tournament-button"
              className="bg-[#007AFF] hover:bg-[#005bb5] text-white px-6 py-3 font-bold uppercase tracking-wider text-xs transition-all duration-200"
            >
              <Plus size={16} className="mr-2" />
              Create Tournament
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#141414] border border-white/10 text-white">
            <DialogHeader>
              <DialogTitle className="font-heading text-2xl uppercase font-bold">
                Create New Tournament
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Tournament Name</Label>
                <Input
                  data-testid="tournament-name-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-[#0A0A0A] border-white/10 text-white mt-2"
                  required
                  placeholder="e.g., IPL 2024, T20 World Cup"
                />
              </div>
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Start Date</Label>
                <Input
                  data-testid="tournament-start-date-input"
                  type="date"
                  value={formData.start_date}
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                  className="bg-[#0A0A0A] border-white/10 text-white mt-2"
                  required
                />
              </div>
              <div>
                <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">End Date</Label>
                <Input
                  data-testid="tournament-end-date-input"
                  type="date"
                  value={formData.end_date}
                  onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                  className="bg-[#0A0A0A] border-white/10 text-white mt-2"
                  required
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button
                  type="submit"
                  data-testid="submit-tournament-button"
                  className="bg-[#007AFF] hover:bg-[#005bb5] text-white flex-1 font-bold uppercase tracking-wider text-xs"
                >
                  Create
                </Button>
                <Button
                  type="button"
                  onClick={resetForm}
                  className="bg-white/10 hover:bg-white/20 text-white flex-1 font-bold uppercase tracking-wider text-xs"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tournaments Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-[#888888]">Loading...</div>
        </div>
      ) : tournaments.length === 0 ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Trophy size={48} className="text-[#888888] mx-auto mb-4" />
            <p className="text-[#888888] mb-4">No tournaments found</p>
            <Button
              onClick={() => setIsAddOpen(true)}
              className="bg-[#007AFF] hover:bg-[#005bb5] text-white"
            >
              Create Your First Tournament
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tournaments.map((tournament) => {
            const statusBadge = getStatusBadge(tournament);
            return (
              <div
                key={tournament.id}
                data-testid={`tournament-card-${tournament.id}`}
                className="bg-[#141414] border border-white/10 overflow-hidden hover:bg-white/5 transition-all duration-200"
              >
                <div className="h-32 bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(rgba(10, 10, 10, 0.7), rgba(10, 10, 10, 0.9)), url('https://images.pexels.com/photos/36230651/pexels-photo-36230651.jpeg')`,
                  }}
                >
                  <div className="p-4 h-full flex flex-col justify-end">
                    <div className="flex items-center gap-2 mb-2">
                      <Trophy size={20} className="text-[#FF9500]" />
                      <span className={`px-2 py-1 text-xs font-bold border uppercase tracking-wider ${statusBadge.color}`}>
                        {statusBadge.label}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-2xl font-bold text-white uppercase tracking-tight mb-4">
                    {tournament.name}
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs uppercase tracking-wider font-bold text-[#888888]">Start Date</span>
                      <span className="text-white text-sm">
                        {new Date(tournament.start_date).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs uppercase tracking-wider font-bold text-[#888888]">End Date</span>
                      <span className="text-white text-sm">
                        {new Date(tournament.end_date).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-white/10">
                      <span className="text-xs uppercase tracking-wider font-bold text-[#888888]">Matches</span>
                      <span className="text-xl font-black text-[#007AFF]">
                        {tournament.match_ids?.length || 0}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Tournaments;
```

---

### File: `src/pages/Statistics.js`
**Purpose:** Placeholder page for future advanced statistics and analytics features.

```javascript
import React from 'react';
import { BarChart3 } from 'lucide-react';

const Statistics = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col items-center justify-center py-20">
        <BarChart3 size={64} className="text-[#888888] mb-6" />
        <h1 className="font-heading text-4xl sm:text-5xl tracking-tighter uppercase font-black text-white mb-4">
          STATISTICS
        </h1>
        <p className="text-[#888888] text-center max-w-md">
          Advanced statistics and analytics features coming soon.
        </p>
      </div>
    </div>
  );
};

export default Statistics;
```

---

## 7. Utility & Hooks

### File: `src/lib/utils.js`
**Purpose:** Utility function for merging Tailwind CSS class names using clsx and tailwind-merge.

```javascript
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
```

### File: `src/hooks/use-toast.js`
**Purpose:** Custom React hook for managing toast notifications with add, update, dismiss, and remove actions.

```javascript
"use client";
import * as React from "react"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST"
}

let count = 0

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString();
}

const toastTimeouts = new Map()

const addToRemoveQueue = (toastId) => {
  if (toastTimeouts.has(toastId)) {
    return
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId)
    dispatch({
      type: "REMOVE_TOAST",
      toastId: toastId,
    })
  }, TOAST_REMOVE_DELAY)

  toastTimeouts.set(toastId, timeout)
}

export const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      };

    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t),
      };

    case "DISMISS_TOAST": {
      const { toastId } = action

      if (toastId) {
        addToRemoveQueue(toastId)
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id)
        })
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? { ...t, open: false }
            : t),
      };
    }
    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        return { ...state, toasts: [] }
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      };
  }
}

const listeners = []
let memoryState = { toasts: [] }

function dispatch(action) {
  memoryState = reducer(memoryState, action)
  listeners.forEach((listener) => {
    listener(memoryState)
  })
}

function toast({ ...props }) {
  const id = genId()
  const update = (props) => dispatch({ type: "UPDATE_TOAST", toast: { ...props, id } })
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id })

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => { if (!open) dismiss() },
    },
  })

  return { id, dismiss, update }
}

function useToast() {
  const [state, setState] = React.useState(memoryState)

  React.useEffect(() => {
    listeners.push(setState)
    return () => {
      const index = listeners.indexOf(setState)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    };
  }, [state])

  return {
    ...state,
    toast,
    dismiss: (toastId) => dispatch({ type: "DISMISS_TOAST", toastId }),
  };
}

export { useToast, toast }
```

---

## 8. Configuration Files

### File: `tailwind.config.js`
**Purpose:** Tailwind CSS configuration with dark mode support, custom fonts (Inter, Barlow Condensed), extended color palette using CSS variables, and animation plugin.

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Barlow Condensed', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))'
        }
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
}
```

### File: `craco.config.js`
**Purpose:** CRACO (Create React App Configuration Override) setup with path aliases (`@` maps to `src/`), ESLint rules for React hooks, and webpack optimizations.

```javascript
const path = require("path");
require("dotenv").config();

const isDevServer = process.env.NODE_ENV !== "production";

const config = {
  enableHealthCheck: process.env.ENABLE_HEALTH_CHECK === "true",
};

let WebpackHealthPlugin;
let setupHealthEndpoints;
let healthPluginInstance;

if (config.enableHealthCheck) {
  WebpackHealthPlugin = require("./plugins/health-check/webpack-health-plugin");
  setupHealthEndpoints = require("./plugins/health-check/health-endpoints");
  healthPluginInstance = new WebpackHealthPlugin();
}

let webpackConfig = {
  eslint: {
    configure: {
      extends: ["plugin:react-hooks/recommended"],
      rules: {
        "react-hooks/rules-of-hooks": "error",
        "react-hooks/exhaustive-deps": "warn",
      },
    },
  },
  webpack: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
    configure: (webpackConfig) => {
      webpackConfig.watchOptions = {
        ...webpackConfig.watchOptions,
        ignored: [
          '**/node_modules/**',
          '**/.git/**',
          '**/build/**',
          '**/dist/**',
          '**/coverage/**',
          '**/public/**',
        ],
      };

      if (config.enableHealthCheck && healthPluginInstance) {
        webpackConfig.plugins.push(healthPluginInstance);
      }
      return webpackConfig;
    },
  },
};

webpackConfig.devServer = (devServerConfig) => {
  if (config.enableHealthCheck && setupHealthEndpoints && healthPluginInstance) {
    const originalSetupMiddlewares = devServerConfig.setupMiddlewares;

    devServerConfig.setupMiddlewares = (middlewares, devServer) => {
      if (originalSetupMiddlewares) {
        middlewares = originalSetupMiddlewares(middlewares, devServer);
      }
      setupHealthEndpoints(devServer, healthPluginInstance);
      return middlewares;
    };
  }

  return devServerConfig;
};

module.exports = webpackConfig;
```

---

## Frontend File Structure Summary

```
frontend/
  package.json                    - Project dependencies & scripts
  tailwind.config.js              - Tailwind CSS configuration
  craco.config.js                 - Build tool configuration
  .env                            - Environment variables
  src/
    index.js                      - React entry point
    index.css                     - Global styles & CSS variables
    App.js                        - Root component with routing
    App.css                       - App-level styles
    lib/
      utils.js                    - Utility functions
    hooks/
      use-toast.js                - Toast notification hook
    components/
      Sidebar.js                  - Navigation sidebar
      ui/                         - Shadcn UI component library
    pages/
      Dashboard.js                - Dashboard with stats & charts
      Players.js                  - Player management (CRUD)
      Teams.js                    - Team management (CRUD)
      Matches.js                  - Match scheduling & scoring
      Tournaments.js              - Tournament management
      Statistics.js               - Statistics placeholder
```

---

**Total Frontend Files: 12 custom files** (excluding Shadcn UI library components)
**Total Lines of Code: ~1,500+**
**Framework: React 19 with React Router v7**
**Styling: Tailwind CSS v3 with dark theme**
**UI Library: Shadcn/UI (Radix UI primitives)**
**Charts: Recharts v3**
**HTTP Client: Axios**

---

*Document generated for College Project Submission*
*Cricket Management System - Frontend Source Code*
