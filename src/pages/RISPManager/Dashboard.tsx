
import React, { useEffect, useState } from 'react';
import { Users, Smartphone, Wifi, Activity, AlertCircle, ArrowRight, Loader2, RefreshCcw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { api } from '../../services/api';

const chartData = [
  { name: 'Mon', revenue: 45000 },
  { name: 'Tue', revenue: 52000 },
  { name: 'Wed', revenue: 48000 },
  { name: 'Thu', revenue: 61000 },
  { name: 'Fri', revenue: 75000 },
  { name: 'Sat', revenue: 82000 },
  { name: 'Sun', revenue: 78000 },
];

const RISPManagerDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<any>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.stats.getOverview();
      setStats(data);
    } catch (err) {
      setError("Unable to connect to the SmartWiFi Backend. Please ensure the server is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center text-slate-400 gap-4">
        <Loader2 className="animate-spin text-sky-600" size={40} />
        <p className="font-medium animate-pulse">Establishing Secure Database Connection...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center text-center p-8">
        <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mb-4">
          <AlertCircle size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Connection Failed</h3>
        <p className="text-slate-500 max-w-sm mb-6 leading-relaxed">{error}</p>
        <button
          onClick={fetchData}
          className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-slate-800 transition-all"
        >
          <RefreshCcw size={18} />
          Retry Connection
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Branch Operations</h2>
          <p className="text-slate-500">Managing **Gitaru Local Market** Instance</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-bold text-slate-700">Live PostgreSQL Linked</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Subscribers</p>
          <div className="flex items-end justify-between mt-2">
            <h3 className="text-3xl font-black text-slate-900">{stats?.activeSessions.toLocaleString()}</h3>
            <span className="text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-lg">+12%</span>
          </div>
        </div>
        <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Revenue (24h)</p>
          <div className="flex items-end justify-between mt-2">
            <h3 className="text-3xl font-black text-slate-900">KES 84k</h3>
            <span className="text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-lg">+5.2%</span>
          </div>
        </div>
        <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">AP Heartbeat</p>
          <div className="flex items-end justify-between mt-2">
            <h3 className="text-3xl font-black text-slate-900">{100 - stats?.downAPs}%</h3>
            <span className={`text-xs font-bold px-2 py-1 rounded-lg ${stats?.downAPs > 0 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
              {stats?.downAPs} APs Down
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">Weekly Revenue Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="revenue" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl">
            <div className="flex items-center gap-3 text-amber-600 mb-2">
              <AlertCircle size={20} />
              <h4 className="font-bold">Urgent Alerts</h4>
            </div>
            <p className="text-xs text-amber-800 font-medium leading-relaxed">
              {stats?.downAPs > 0
                ? `${stats.downAPs} Access Points have lost connectivity. Probable power failure. Maintenance team notified.`
                : "All Access Points are currently reporting healthy heartbeats. No urgent actions required."}
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl shadow-slate-200">
            <h4 className="font-bold">Recent Signups (Live)</h4>
            <div className="mt-4 space-y-3">
              {[
                { name: 'John Doe', plan: '30 Days Premium', time: '2m ago' },
                { name: 'Mary Wanjiku', plan: '12 Hours Std', time: '15m ago' },
              ].map((signup, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-2xl">
                  <div>
                    <p className="text-xs font-bold">{signup.name}</p>
                    <p className="text-[10px] text-slate-400">{signup.plan}</p>
                  </div>
                  <span className="text-[10px] font-medium text-sky-400">{signup.time}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-xs font-bold text-sky-400 flex items-center justify-center gap-2 hover:underline">
              View All Records <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RISPManagerDashboard;
