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
        <p className="text-sm text-[#888888] mt-2 tracking-wide">Cricket Management System Overview</p>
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
