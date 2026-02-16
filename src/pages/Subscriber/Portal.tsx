
import React from 'react';
import { Wifi, Zap, Smartphone, ArrowRight, ShieldCheck, Clock, Download, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';

const SubscriberPortal: React.FC = () => {
  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-500">
      {/* Active Status Card */}
      <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-sky-100 border border-sky-50 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-black text-slate-900 uppercase tracking-widest">Connected</span>
            </div>
            <ShieldCheck size={20} className="text-emerald-500" />
          </div>

          <h2 className="text-4xl font-black text-slate-900 tracking-tight">12:45:01</h2>
          <p className="text-slate-500 font-medium mt-1 uppercase text-[10px] tracking-widest">Remaining Validity</p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-3xl">
              <div className="flex items-center gap-2 text-sky-600 mb-1">
                <Download size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">Downloaded</span>
              </div>
              <p className="text-lg font-black text-slate-900">4.2 GB</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-3xl">
              <div className="flex items-center gap-2 text-indigo-500 mb-1">
                <Upload size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">Uploaded</span>
              </div>
              <p className="text-lg font-black text-slate-900">1.8 GB</p>
            </div>
          </div>
        </div>
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-sky-50 rounded-full blur-3xl opacity-50"></div>
      </div>

      {/* Quick Action */}
      <div className="grid grid-cols-1 gap-4">
        <Link to="/plans" className="bg-sky-600 text-white p-6 rounded-[2rem] flex items-center justify-between shadow-lg shadow-sky-200 group active:scale-[0.98] transition-all">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-2xl">
              <Zap size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h4 className="font-black text-lg">Running Low?</h4>
              <p className="text-sky-100 text-xs font-medium">Add more time instantly with M-PESA</p>
            </div>
          </div>
          <ArrowRight className="group-hover:translate-x-2 transition-transform" />
        </Link>
      </div>

      {/* Device Management */}
      <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-6 px-2">
          <h4 className="font-bold text-slate-900">My Linked Devices</h4>
          <span className="text-xs font-black text-sky-600 uppercase tracking-widest">2 of 2 Max</span>
        </div>
        <div className="space-y-3">
          {[
            { name: 'iPhone 15 Pro', id: 'Active Now', icon: Smartphone },
            { name: 'MacBook Air', id: 'Last used 1h ago', icon: Smartphone },
          ].map((device, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div className="flex items-center gap-4">
                <device.icon size={20} className="text-slate-400" />
                <div>
                  <p className="text-sm font-bold text-slate-900">{device.name}</p>
                  <p className="text-[10px] text-slate-400 font-medium">{device.id}</p>
                </div>
              </div>
              <button className="text-[10px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-50 px-3 py-1.5 rounded-lg transition-colors">Unlink</button>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center p-6 bg-slate-100/50 rounded-3xl border border-dashed border-slate-200">
         <p className="text-xs text-slate-500 font-medium">Need help? WhatsApp Support at <span className="font-bold text-sky-600">+254 700 000 000</span></p>
      </div>
    </div>
  );
};

export default SubscriberPortal;
