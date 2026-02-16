
import React, { useState, useEffect } from 'react';
import {
  MoreHorizontal, Search, Filter, Plus, Mail, Phone,
  ShieldCheck, ShieldAlert, Edit2, Loader2
} from 'lucide-react';
import { api } from '../services/api';
import { Subscriber, Plan } from '../types';
import { SubscriptionStatus } from '../types';

const Subscribers: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [plans, setPlans] = useState<Plan[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const [subsData, plansData] = await Promise.all([
        api.subscribers.getAll(),
        api.plans.getAll()
      ]);
      setSubscribers(subsData);
      setPlans(plansData);
      setLoading(false);
    };
    loadData();
  }, []);

  const filteredSubscribers = subscribers.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Subscriber Management</h2>
          <p className="text-slate-500">Managing real-time records from PostgreSQL</p>
        </div>
        <button className="flex items-center gap-2 bg-sky-600 text-white px-4 py-2.5 rounded-xl font-semibold shadow-lg shadow-sky-200 hover:bg-sky-700 transition-all active:scale-95">
          <Plus size={20} />
          Add Subscriber
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 focus-within:ring-2 focus-within:ring-sky-500/10 transition-all flex-1 max-w-md">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, email, or ID..."
              className="bg-transparent border-none outline-none text-sm w-full font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
              <Filter size={16} />
              Filters
            </button>
            <button className="px-4 py-2 text-sm font-semibold text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
              Export CSV
            </button>
          </div>
        </div>

        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400 gap-3">
            <Loader2 className="animate-spin text-sky-500" size={32} />
            <p className="text-sm font-medium">Querying Subscriber Records...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Subscriber</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Current Plan</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSubscribers.map((sub) => {
                  const plan = plans.find(p => p.planId === sub.planId);
                  return (
                    <tr key={sub.subscriberId} className="hover:bg-slate-50/80 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold border border-slate-200">
                            {sub.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{sub.name}</p>
                            <div className="flex items-center gap-3 mt-0.5 text-slate-500">
                              <span className="flex items-center gap-1 text-[11px]">
                                <Mail size={12} /> {sub.email}
                              </span>
                              <span className="flex items-center gap-1 text-[11px]">
                                <Phone size={12} /> {sub.contactNumber}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                          sub.status === SubscriptionStatus.ACTIVE
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {sub.status === SubscriptionStatus.ACTIVE ? <ShieldCheck size={14} /> : <ShieldAlert size={14} />}
                          {sub.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-semibold text-slate-700">{plan?.name}</p>
                          <p className="text-xs text-slate-500">{plan?.bandwidthLimit} Mbps Bound</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-all">
                            <Edit2 size={18} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">
                            <MoreHorizontal size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {!loading && (
          <div className="p-4 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
            <p className="text-xs font-bold text-slate-500 uppercase">Showing {filteredSubscribers.length} total records</p>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 text-sm font-bold bg-white text-sky-600 border border-sky-200 rounded-lg shadow-sm">1</button>
              <button className="px-3 py-1.5 text-sm font-semibold text-slate-600 hover:bg-white rounded-lg transition-colors">2</button>
              <button className="px-3 py-1.5 text-sm font-semibold text-slate-600 hover:bg-white rounded-lg transition-colors">Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Subscribers;
