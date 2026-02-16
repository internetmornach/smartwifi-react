
import React, { useState } from 'react';
import {
  Building2,
  Server,
  Globe,
  BellRing,
  ShieldCheck,
  Database,
  Save,
  Eye,
  EyeOff,
  Cpu,
  Mail,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  // Added missing Wifi icon import
  Wifi
} from 'lucide-react';

type SettingsTab = 'general' | 'auth' | 'network' | 'notifications' | 'security';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [showSecret, setShowSecret] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success'>('idle');

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }, 1500);
  };

  const TabButton = ({ id, label, icon: Icon }: { id: SettingsTab, label: string, icon: any }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm whitespace-nowrap ${
        activeTab === id
          ? 'bg-sky-50 text-sky-600 shadow-sm'
          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Settings</h2>
          <p className="text-slate-500 mt-1">Configure your RISP identity, authentication backend, and global network policies.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className={`flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all min-w-[160px] ${
            saveStatus === 'success'
              ? 'bg-emerald-500 text-white'
              : 'bg-sky-600 text-white shadow-lg shadow-sky-100 hover:bg-sky-700 active:scale-95 disabled:opacity-70'
          }`}
        >
          {isSaving ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : saveStatus === 'success' ? (
            <>
              <CheckCircle2 size={18} />
              Saved Successfully
            </>
          ) : (
            <>
              <Save size={18} />
              Save Configuration
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide">
          <TabButton id="general" label="General Branding" icon={Building2} />
          <TabButton id="auth" label="RADIUS & Auth" icon={Server} />
          <TabButton id="network" label="Network Defaults" icon={Globe} />
          <TabButton id="notifications" label="Alert & Notifications" icon={BellRing} />
          <TabButton id="security" label="Advanced Security" icon={ShieldCheck} />
        </div>

        {/* Settings Form Area */}
        <div className="lg:col-span-9 space-y-8">

          {/* General Tab */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Organization Profile</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">WISP Brand Name</label>
                    <input type="text" defaultValue="SmartWiFi Networks Kenya" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-sky-500/20 outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Support Email</label>
                    <input type="email" defaultValue="support@managedwifi.co.ke" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-sky-500/20 outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Contact Phone</label>
                    <input type="text" defaultValue="+254 700 000 000" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-sky-500/20 outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Regional Currency</label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-sky-500/20 outline-none">
                      <option>KES - Kenya Shilling</option>
                      <option>USD - US Dollar</option>
                      <option>UGX - Uganda Shilling</option>
                    </select>
                  </div>
                </div>
              </section>

              <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Visual Identity</h3>
                <div className="flex items-center gap-8">
                  <div className="w-24 h-24 bg-sky-100 rounded-3xl flex items-center justify-center border-2 border-dashed border-sky-300">
                    <Wifi size={40} className="text-sky-600" />
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-slate-600 max-w-sm">Upload your company logo. This will appear on the dashboard header and subscriber captive portals.</p>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors">Change Logo</button>
                      <button className="px-4 py-2 text-rose-600 text-xs font-bold">Remove</button>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* Auth Tab */}
          {activeTab === 'auth' && (
            <div className="space-y-6">
              <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <Database size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">RADIUS Server Connectivity</h3>
                </div>

                <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl mb-8 flex gap-3">
                  <AlertCircle size={20} className="text-amber-600 shrink-0" />
                  <p className="text-xs text-amber-800 leading-relaxed font-medium">
                    Changes to RADIUS settings require a manual reload of the Policy Engine. Active sessions will remain authenticated until the next re-auth interval.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-8 space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Primary RADIUS Host (IP/FQDN)</label>
                      <input type="text" defaultValue="192.168.10.50" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-mono focus:ring-2 focus:ring-sky-500/20 outline-none" />
                    </div>
                    <div className="md:col-span-4 space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Auth Port</label>
                      <input type="text" defaultValue="1812" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-mono focus:ring-2 focus:ring-sky-500/20 outline-none" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">RADIUS Shared Secret</label>
                    <div className="relative group">
                      <input
                        type={showSecret ? "text" : "password"}
                        defaultValue="SmartWiFiSecret2025!"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-mono focus:ring-2 focus:ring-sky-500/20 outline-none pr-12"
                      />
                      <button
                        onClick={() => setShowSecret(!showSecret)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-600 transition-colors"
                      >
                        {showSecret ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-4">
                    <button className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-100 hover:bg-indigo-700">
                      <Cpu size={16} />
                      Test Connectivity
                    </button>
                    <span className="text-xs text-slate-400 font-medium">Last test: 4 mins ago (Success)</span>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* Network Tab */}
          {activeTab === 'network' && (
            <div className="space-y-6">
              <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Global CoA & QoS Defaults</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 border border-slate-100 group">
                    <div>
                      <p className="font-bold text-slate-800">Dynamic CoA Triggers</p>
                      <p className="text-xs text-slate-500 mt-1">Enable Change of Authorization when subscriber plan is changed or suspended.</p>
                    </div>
                    <div className="w-12 h-7 bg-sky-500 rounded-full flex items-center justify-end px-1 cursor-pointer shadow-inner">
                      <div className="w-5 h-5 bg-white rounded-full shadow-md"></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Session Idle Timeout (Secs)</label>
                      <input type="number" defaultValue="3600" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-sky-500/20 outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Max Retransmit Count</label>
                      <input type="number" defaultValue="3" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-sky-500/20 outline-none" />
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Alert Routing</h3>
                <div className="space-y-4">
                  {[
                    { title: 'Access Point Offline', desc: 'Notify when an AP loses heartbeat for > 5 mins', icon: Wifi, channel: 'Email + Push' },
                    { title: 'New Subscriber Signup', desc: 'Success notification for self-onboarding', icon: Smartphone, channel: 'Email' },
                    { title: 'Low Balance Warning', desc: 'Alert subscribers when validity is < 24 hours', icon: Mail, channel: 'SMS' },
                  ].map((alert, idx) => (
                    <div key={idx} className="flex items-center justify-between p-5 rounded-2xl border border-slate-100 hover:border-sky-100 hover:bg-sky-50/30 transition-all cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="p-2.5 bg-slate-100 rounded-xl text-slate-500 group-hover:bg-white transition-colors">
                          <alert.icon size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 text-sm">{alert.title}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{alert.desc}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest bg-slate-100 text-slate-600 px-2 py-1 rounded-lg">{alert.channel}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Advanced Protection</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                    <div>
                      <p className="font-bold text-slate-800 text-sm">Strict MAC Binding</p>
                      <p className="text-xs text-slate-500">Prevent shared accounts by locking session to initial MAC address.</p>
                    </div>
                    <div className="w-12 h-7 bg-sky-500 rounded-full flex items-center justify-end px-1 cursor-pointer">
                      <div className="w-5 h-5 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                    <div>
                      <p className="font-bold text-slate-800 text-sm">Block DNS Leakage</p>
                      <p className="text-xs text-slate-500">Force all clients to use organization-approved DNS resolvers.</p>
                    </div>
                    <div className="w-12 h-7 bg-slate-200 rounded-full flex items-center justify-start px-1 cursor-pointer">
                      <div className="w-5 h-5 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Settings;
