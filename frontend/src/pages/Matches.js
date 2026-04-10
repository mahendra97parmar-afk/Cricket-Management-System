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
                    <Input
                      data-testid="team1-runs-input"
                      type="number"
                      value={scoreData.team1_score.runs}
                      onChange={(e) => setScoreData({
                        ...scoreData,
                        team1_score: { ...scoreData.team1_score, runs: parseInt(e.target.value) || 0 }
                      })}
                      className="bg-[#0A0A0A] border-white/10 text-white mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Wickets</Label>
                    <Input
                      data-testid="team1-wickets-input"
                      type="number"
                      value={scoreData.team1_score.wickets}
                      onChange={(e) => setScoreData({
                        ...scoreData,
                        team1_score: { ...scoreData.team1_score, wickets: parseInt(e.target.value) || 0 }
                      })}
                      className="bg-[#0A0A0A] border-white/10 text-white mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Overs</Label>
                    <Input
                      data-testid="team1-overs-input"
                      type="number"
                      step="0.1"
                      value={scoreData.team1_score.overs}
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
                    <Input
                      data-testid="team2-runs-input"
                      type="number"
                      value={scoreData.team2_score.runs}
                      onChange={(e) => setScoreData({
                        ...scoreData,
                        team2_score: { ...scoreData.team2_score, runs: parseInt(e.target.value) || 0 }
                      })}
                      className="bg-[#0A0A0A] border-white/10 text-white mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Wickets</Label>
                    <Input
                      data-testid="team2-wickets-input"
                      type="number"
                      value={scoreData.team2_score.wickets}
                      onChange={(e) => setScoreData({
                        ...scoreData,
                        team2_score: { ...scoreData.team2_score, wickets: parseInt(e.target.value) || 0 }
                      })}
                      className="bg-[#0A0A0A] border-white/10 text-white mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-xs uppercase tracking-wider font-bold text-[#888888]">Overs</Label>
                    <Input
                      data-testid="team2-overs-input"
                      type="number"
                      step="0.1"
                      value={scoreData.team2_score.overs}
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
                    <SelectTrigger data-testid="match-winner-select" className="bg-[#0A0A0A] border-white/10 text-white mt-2">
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
                <Button
                  onClick={handleUpdateScore}
                  data-testid="save-score-button"
                  className="bg-[#007AFF] hover:bg-[#005bb5] text-white flex-1 font-bold uppercase tracking-wider text-xs"
                >
                  Save Score
                </Button>
                <Button
                  onClick={() => setIsScoreOpen(false)}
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
