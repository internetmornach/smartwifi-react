
import React from 'react';
import { Sliders, Zap, Shield, Save, RefreshCw } from 'lucide-react';
import { MOCK_PLANS } from '../constants';

const Policies: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">QoS & Policy Engine</h2>
        <p className="text-slate-500">Configure global bandwidth rules and dynamic Change of Authorization (CoA) triggers.</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Active Plans Configuration */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders size={20} className="text-sky-600" />
              <h3 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Defined Subscription Plans</h3>
            </div>
            <button className="text-sky-600 text-xs font-bold hover:underline">Add New Profile</button>
          </div>
          <div className="divide-y divide-slate-100">
            {MOCK_PLANS.map((plan) => (
              <div key={plan.planId} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:bg-slate-50/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-600">
                    <Zap size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{plan.name}</h4>
                    <p className="text-sm text-slate-500">Profile ID: PLAN-00{plan.planId}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 sm:flex sm:items-center sm:gap-12">
                  <div className="text-center sm:text-left">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">DL Limit</p>
                    <p className="text-lg font-bold text-slate-900">{plan.bandwidthLimit} <span className="text-xs font-medium">Mbps</span></p>
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Priority</p>
                    <p className={`text-sm font-bold ${plan.qosRule === 'Critical' ? 'text-rose-600' : plan.qosRule === 'High Priority' ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {plan.qosRule}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-all">Edit Rules</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-6 text-sky-600">
              <Shield size={20} />
              <h3 className="font-bold text-slate-900">Security Policies</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                <div>
                  <p className="text-sm font-bold text-slate-700">Isolate Clients</p>
                  <p className="text-xs text-slate-500">Prevent P2P between connected devices</p>
                </div>
                <div className="w-10 h-6 bg-sky-500 rounded-full flex items-center justify-end px-1 cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                <div>
                  <p className="text-sm font-bold text-slate-700">MAC Whitelisting</p>
                  <p className="text-xs text-slate-500">Enforce device binding strictly</p>
                </div>
                <div className="w-10 h-6 bg-sky-500 rounded-full flex items-center justify-end px-1 cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-sky-600 p-6 rounded-2xl shadow-lg shadow-sky-200 text-white relative overflow-hidden">
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-2 mb-4">
                <RefreshCw size={20} className="animate-spin-slow" />
                <h3 className="font-bold">CoA Engine State</h3>
              </div>
              <p className="text-sky-100 text-sm mb-6 flex-1">
                The Policy Engine is currently synchronizing with 154 routers. Estimated sync latency: 85ms.
              </p>
              <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 w-fit">
                <Save size={16} />
                Push Global Update
              </button>
            </div>
            <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Policies;
