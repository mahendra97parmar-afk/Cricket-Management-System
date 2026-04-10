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
                <div
                  className="h-32 bg-cover bg-center"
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
