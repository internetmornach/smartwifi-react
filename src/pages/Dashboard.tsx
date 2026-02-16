
import React from 'react';
import {
  Users,
  Smartphone,
  Wifi,
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  // Added missing Activity icon import
  Activity
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { MOCK_ROUTERS } from '../constants';

const trafficData = [
  { time: '00:00', download: 45, upload: 12 },
  { time: '04:00', download: 30, upload: 8 },
  { time: '08:00', download: 120, upload: 45 },
  { time: '12:00', download: 180, upload: 60 },
  { time: '16:00', download: 240, upload: 85 },
  { time: '20:00', download: 310, upload: 110 },
  { time: '23:59', download: 150, upload: 50 },
];

const StatCard = ({ title, value, change, trend, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transition-transform hover:scale-[1.02] cursor-default">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-2.5 rounded-xl ${color}`}>
        <Icon size={22} className="text-white" />
      </div>
      <div className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}
      </div>
    </div>
    <p className="text-sm font-medium text-slate-500">{title}</p>
    <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Network Overview</h2>
          <p className="text-slate-500">Real-time health and usage across 150+ Access Points</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-1.5 rounded-lg text-sm font-semibold">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            System Live
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Sessions"
          value="1,542"
          change="+12.5%"
          trend="up"
          icon={Users}
          color="bg-sky-500"
        />
        <StatCard
          title="Total Devices"
          value="4,208"
          change="+3.2%"
          trend="up"
          icon={Smartphone}
          color="bg-indigo-500"
        />
        <StatCard
          title="Average Latency"
          value="42ms"
          change="-8.1%"
          trend="down"
          icon={Activity}
          color="bg-emerald-500"
        />
        <StatCard
          title="Down APs"
          value="3"
          change="+1"
          trend="up"
          icon={AlertTriangle}
          color="bg-rose-500"
        />
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Network Traffic */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900">Aggregate Traffic (24h)</h3>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-sky-500"></span>
                <span className="text-slate-500 uppercase tracking-wider">Download</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-indigo-300"></span>
                <span className="text-slate-500 uppercase tracking-wider">Upload</span>
              </div>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData}>
                <defs>
                  <linearGradient id="colorDown" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="time"
                  axisLine={false}
                  tickLine={false}
                  tick={{fill: '#94a3b8', fontSize: 12}}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{fill: '#94a3b8', fontSize: 12}}
                />
                <Tooltip
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                  cursor={{stroke: '#0ea5e9', strokeWidth: 1}}
                />
                <Area
                  type="monotone"
                  dataKey="download"
                  stroke="#0ea5e9"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorDown)"
                  animationDuration={1500}
                />
                <Area
                  type="monotone"
                  dataKey="upload"
                  stroke="#818cf8"
                  strokeWidth={2}
                  fillOpacity={0}
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AP Distribution */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">Top Access Points</h3>
          <div className="space-y-6">
            {MOCK_ROUTERS.map((router) => (
              <div key={router.routerId} className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${router.status === 'Online' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                  <Wifi size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{router.location}</p>
                  <p className="text-xs text-slate-500">{router.model}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">{router.connectedDeviceCount}</p>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Devices</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            View All Infrastructure
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
