
import React from 'react';
import { Smartphone, Laptop, Tablet, HardDrive, ShieldCheck, ShieldX, Link as LinkIcon, Unlink } from 'lucide-react';

const devices = [
  { id: 1, owner: 'Peter Waweru', type: 'Smartphone', mac: 'AA:BB:CC:DD:EE:01', status: 'Authorized', date: 'Oct 14, 2025' },
  { id: 2, owner: 'Peter Waweru', type: 'Laptop', mac: 'AA:BB:CC:DD:EE:02', status: 'Authorized', date: 'Oct 15, 2025' },
  { id: 3, owner: 'Jane Mureithi', type: 'Tablet', mac: 'AA:BB:CC:DD:EE:03', status: 'Blocked', date: 'Oct 20, 2025' },
  { id: 4, owner: 'Alice Kamau', type: 'Smart TV', mac: 'AA:BB:CC:DD:EE:04', status: 'Authorized', date: 'Oct 22, 2025' },
];

const DeviceIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'Smartphone': return <Smartphone size={20} />;
    case 'Laptop': return <Laptop size={20} />;
    case 'Tablet': return <Tablet size={20} />;
    default: return <HardDrive size={20} />;
  }
};

const DeviceManagement: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Device Inventory</h2>
          <p className="text-slate-500">Monitor and enforce MAC address binding (Device Linking)</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-white text-slate-700 border border-slate-200 px-4 py-2.5 rounded-xl font-semibold shadow-sm hover:bg-slate-50">
            Export Audit Log
          </button>
          <button className="bg-sky-600 text-white px-4 py-2.5 rounded-xl font-semibold shadow-lg shadow-sky-200 hover:bg-sky-700">
            Manual Register
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {devices.map((device) => (
          <div key={device.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative group">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-2xl ${device.status === 'Authorized' ? 'bg-sky-50 text-sky-600' : 'bg-rose-50 text-rose-600'}`}>
                <DeviceIcon type={device.type} />
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                  device.status === 'Authorized' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                }`}>
                  {device.status}
                </span>
              </div>
            </div>

            <h4 className="font-bold text-slate-900">{device.type}</h4>
            <p className="text-sm text-slate-500 mt-1 flex items-center gap-1.5">
              <span className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">{device.mac}</span>
            </p>

            <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Linked Owner</p>
                <p className="text-sm font-semibold text-slate-700">{device.owner}</p>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {device.status === 'Authorized' ? (
                  <button className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors title='Block Device'">
                    <ShieldX size={18} />
                  </button>
                ) : (
                  <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors title='Authorize Device'">
                    <ShieldCheck size={18} />
                  </button>
                )}
                <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg transition-colors title='Unlink Device'">
                  <Unlink size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Add New Placeholder */}
        <button className="bg-slate-50 border-2 border-dashed border-slate-200 p-6 rounded-2xl flex flex-col items-center justify-center gap-3 text-slate-400 hover:border-sky-300 hover:text-sky-500 transition-all group">
          <div className="p-3 bg-white rounded-full shadow-sm group-hover:shadow-md transition-all">
            <Plus size={24} />
          </div>
          <span className="font-bold text-sm">Bind New Hardware</span>
        </button>
      </div>
    </div>
  );
};

const Plus = ({ size }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
);

export default DeviceManagement;
