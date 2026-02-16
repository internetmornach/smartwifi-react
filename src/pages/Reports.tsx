
import React from 'react';
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Calendar, Download, TrendingUp, Users } from 'lucide-react';

const monthlyData = [
  { name: 'Jan', subscribers: 1200, revenue: 2.4 },
  { name: 'Feb', subscribers: 1350, revenue: 2.7 },
  { name: 'Mar', subscribers: 1420, revenue: 2.9 },
  { name: 'Apr', subscribers: 1542, revenue: 3.1 },
];

const deviceDist = [
  { name: 'Android', value: 45, color: '#0ea5e9' },
  { name: 'iOS', value: 35, color: '#818cf8' },
  { name: 'Windows', value: 15, color: '#2dd4bf' },
  { name: 'Other', value: 5, color: '#94a3b8' },
];

const Reports: React.FC = () => {
  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Analytics & Reports</h2>
          <p className="text-slate-500">Comprehensive insights into network usage and revenue protection.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 bg-white text-slate-700 border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold shadow-sm hover:bg-slate-50">
            <Calendar size={16} />
            Last 30 Days
          </button>
          <button className="flex items-center gap-2 bg-sky-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-sky-200 hover:bg-sky-700">
            <Download size={16} />
            Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Subscriber Growth */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-sky-100 text-sky-600 rounded-lg">
                <Users size={20} />
              </div>
              <h3 className="font-bold text-slate-900">Subscriber Acquisition</h3>
            </div>
            <span className="text-emerald-600 font-bold text-sm bg-emerald-50 px-2 py-1 rounded-lg">+18% YoY</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                />
                <Bar dataKey="subscribers" fill="#0ea5e9" radius={[6, 6, 0, 0]} barSize={40} />
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Device Ecosystem */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-8">Connected Device Ecosystem</h3>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="h-48 w-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceDist}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {deviceDist.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 w-full space-y-4">
              {deviceDist.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                    <span className="text-sm font-medium text-slate-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Protection Alert */}
      <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl flex items-center gap-6">
        <div className="p-4 bg-amber-100 text-amber-600 rounded-2xl hidden sm:block">
          <TrendingUp size={32} />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-amber-900">Revenue Protection Success</h4>
          <p className="text-amber-700 text-sm mt-1">
            Automated CoA enforcement has prevented an estimated <span className="font-bold">KES 14,200</span> in revenue leakage this month by blocking unauthorized MAC cloning attempts.
          </p>
        </div>
        <button className="bg-amber-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-amber-700 shadow-md shadow-amber-200">
          Audit Detail
        </button>
      </div>
    </div>
  );
};

export default Reports;
