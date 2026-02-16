
import React from 'react';
import { Globe, Server, ShieldCheck, Activity, Users, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '00:00', users: 12000 },
  { name: '04:00', users: 8000 },
  { name: '08:00', users: 25000 },
  { name: '12:00', users: 32000 },
  { name: '16:00', users: 45000 },
  { name: '20:00', users: 42000 },
  { name: '23:59', users: 28000 },
];

const SuperAdminDashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight">Global Command Center</h2>
          <p className="text-slate-400 mt-1 uppercase text-xs font-bold tracking-widest">System Health: Optimal</p>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-500 uppercase">System Uptime</p>
            <p className="text-sky-400 font-bold">99.998%</p>
          </div>
          <div className="h-10 w-px bg-slate-800"></div>
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-500 uppercase">Global Load</p>
            <p className="text-emerald-400 font-bold">24.2%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total RISPs', val: '12', icon: Server, color: 'text-sky-500' },
          { label: 'Total APs', val: '2,408', icon: Globe, color: 'text-indigo-500' },
          { label: 'Global Sessions', val: '48,152', icon: Users, color: 'text-emerald-500' },
          { label: 'Security Threats', val: '0', icon: ShieldCheck, color: 'text-emerald-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl">
            <stat.icon className={`${stat.color} mb-4`} size={24} />
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-black text-white mt-1">{stat.val}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-slate-900/50 border border-slate-800 p-8 rounded-3xl">
          <h3 className="text-white font-bold mb-8">Global Concurent Users</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10}} />
                <Tooltip contentStyle={{backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px'}} />
                <Area type="monotone" dataKey="users" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorUsers)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
            <h3 className="text-white font-bold mb-4">Instance Health</h3>
            <div className="space-y-4">
              {['Gitaru Branch', 'Mombasa West', 'Nairobi CBD'].map((branch, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-2xl">
                  <span className="text-sm text-slate-300 font-medium">{branch}</span>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                    <span className="text-[10px] font-bold text-emerald-500 uppercase">Stable</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-sky-600 p-6 rounded-3xl text-white">
            <Activity className="mb-4" />
            <h4 className="font-bold">System Maintenance</h4>
            <p className="text-xs text-sky-100 mt-1">Core Policy Engine upgrade scheduled for 02:00 UTC tomorrow. All CoA requests will be queued.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
