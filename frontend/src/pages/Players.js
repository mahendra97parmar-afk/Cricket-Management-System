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
