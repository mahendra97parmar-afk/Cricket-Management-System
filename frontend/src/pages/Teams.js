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
