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
