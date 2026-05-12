'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Users, Settings, Mail, Trash2, ShieldCheck, User } from 'lucide-react';

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [config, setConfig] = useState({
    contactEmail: '',
    phone: '',
    address: '',
    siteName: 'PortsTraitWatch'
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!authLoading) {
      if (!user || user.role !== 'admin') {
        toast.error('Unauthorized access');
        router.push('/');
      } else {
        fetchData();
      }
    }
  }, [user, authLoading, router]);

  const fetchData = async () => {
    try {
      const [usersRes, configRes] = await Promise.all([
        fetch('/api/admin/users'),
        fetch('/api/admin/config')
      ]);
      
      const usersData = await usersRes.json();
      const configData = await configRes.json();

      if (usersRes.ok) setUsers(usersData.users || []);
      if (configRes.ok) setConfig(configData.config || config);
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      const res = await fetch('/api/admin/users', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setUsers(users.filter(u => u._id !== id));
        toast.success('User deleted');
      } else {
        toast.error('Failed to delete user');
      }
    } catch (error) {
      toast.error('Error deleting user');
    }
  };

  const handleConfigUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
      if (res.ok) {
        toast.success('Configuration updated');
      } else {
        toast.error('Update failed');
      }
    } catch (error) {
      toast.error('Error updating config');
    }
  };

  if (authLoading || loading) return (
    <div className="min-h-screen bg-[#0b1d35] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#009ee3]"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0b1d35] text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-black flex items-center gap-3">
              <ShieldCheck className="text-[#009ee3] w-10 h-10" />
              ADMIN DASHBOARD
            </h1>
            <p className="text-gray-400 mt-2">Manage users and platform settings</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User Management Section */}
          <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 overflow-hidden">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#009ee3]" /> Registered Users
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400 text-sm uppercase">
                    <th className="pb-4">User</th>
                    <th className="pb-4">Role</th>
                    <th className="pb-4">Joined</th>
                    <th className="pb-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {users.map((u) => (
                    <tr key={u._id} className="hover:bg-white/5 transition-colors">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#009ee3]/20 rounded-full flex items-center justify-center">
                            <User className="w-4 h-4 text-[#009ee3]" />
                          </div>
                          <div>
                            <div className="font-semibold">{u.fullName}</div>
                            <div className="text-xs text-gray-400">{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${u.role === 'admin' ? 'bg-purple-500/20 text-purple-400' : 'bg-green-500/20 text-green-400'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="py-4 text-sm text-gray-400">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-4 text-right">
                        {u.role !== 'admin' && (
                          <button 
                            onClick={() => deleteUser(u._id)}
                            className="text-red-400 hover:text-red-300 p-2 rounded-lg hover:bg-red-400/10 transition-all"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Site Configuration Section */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Settings className="w-5 h-5 text-[#009ee3]" /> Platform Settings
            </h2>
            <form onSubmit={handleConfigUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                  <Mail className="w-4 h-4" /> Contact Email
                </label>
                <input
                  type="email"
                  value={config.contactEmail}
                  onChange={(e) => setConfig({ ...config, contactEmail: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#009ee3] transition-all"
                  placeholder="support@portstraitwatch.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                <input
                  type="text"
                  value={config.phone}
                  onChange={(e) => setConfig({ ...config, phone: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#009ee3] transition-all"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Office Address</label>
                <textarea
                  value={config.address}
                  onChange={(e) => setConfig({ ...config, address: e.target.value })}
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#009ee3] transition-all resize-none"
                  placeholder="123 Oxford St, London, UK"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#009ee3] hover:bg-[#008bc7] text-white font-bold py-3 rounded-xl shadow-lg transition-all mt-4"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
