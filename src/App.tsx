
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, Smartphone, Settings as SettingsIcon, Activity,
  ShieldCheck, LogOut, Bell, Search, Wifi, Menu, X, Globe, Layers,
  Zap, CreditCard, User, HelpCircle, HardDrive
} from 'lucide-react';

// Persona Components
import SuperAdminDashboard from './pages/SuperAdmin/Dashboard';
import RISPManagerDashboard from './pages/RISPManager/Dashboard';
import SubscriberPortal from './pages/Subscriber/Portal';
import Settings from './pages/Settings';
import Subscribers from './pages/Subscribers';
import DeviceManagement from './pages/DeviceManagement';
import Policies from './pages/Policies';
import Reports from './pages/Reports';
import PlanSelection from './pages/PlanSelection';

type UserRole = 'SuperAdmin' | 'RISPManager' | 'Subscriber';

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole>('SuperAdmin');

  return (
    <HashRouter>
      {/* Persona Switcher (For Demo/Dev Purposes) */}
      <div className="fixed bottom-6 right-6 z-[100] bg-white/80 backdrop-blur-md border border-slate-200 p-2 rounded-2xl shadow-2xl flex gap-1">
        {(['SuperAdmin', 'RISPManager', 'Subscriber'] as UserRole[]).map((role) => (
          <button
            key={role}
            onClick={() => setUserRole(role)}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              userRole === role ? 'bg-sky-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      <Routes>
        {userRole === 'SuperAdmin' && (
          // Fixed error: Type '{ children: Element; role: "SuperAdmin"; }' is not assignable to type 'IntrinsicAttributes & { children: ReactNode; }'.
          <Route path="/*" element={<SuperAdminLayout><SuperAdminRoutes /></SuperAdminLayout>} />
        )}
        {userRole === 'RISPManager' && (
          // Fixed error: Type '{ children: Element; role: "RISPManager"; }' is not assignable to type 'IntrinsicAttributes & { children: ReactNode; }'.
          <Route path="/*" element={<RISPManagerLayout><RISPManagerRoutes /></RISPManagerLayout>} />
        )}
        {userRole === 'Subscriber' && (
          // Fixed error: Type '{ children: Element; role: "Subscriber"; }' is not assignable to type 'IntrinsicAttributes & { children: ReactNode; }'.
          <Route path="/*" element={<SubscriberLayout><SubscriberRoutes /></SubscriberLayout>} />
        )}
      </Routes>
    </HashRouter>
  );
};

// --- LAYOUTS ---

const SidebarLink = ({ to, icon: Icon, children }: { to: string, icon: any, children: React.ReactNode }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link to={to} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      isActive ? 'bg-sky-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-100 hover:text-sky-600'
    }`}>
      <Icon size={20} />
      <span className="font-medium">{children}</span>
    </Link>
  );
};

const SuperAdminLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex min-h-screen bg-[#0f172a] text-slate-100">
    <aside className="w-64 border-r border-slate-800 p-6 flex flex-col">
      <div className="flex items-center gap-2 mb-10 text-sky-500">
        <Layers size={24} />
        <h1 className="text-xl font-black tracking-tight">GLOBAL CTRL</h1>
      </div>
      <nav className="flex-1 space-y-2">
        <SidebarLink to="/" icon={Globe}>Global View</SidebarLink>
        <SidebarLink to="/risps" icon={Layers}>RISP Instances</SidebarLink>
        <SidebarLink to="/infrastructure" icon={HardDrive}>Infrastructure</SidebarLink>
        <SidebarLink to="/audit" icon={Activity}>System Logs</SidebarLink>
        <SidebarLink to="/settings" icon={SettingsIcon}>Core Config</SidebarLink>
      </nav>
    </aside>
    <main className="flex-1 p-8 overflow-auto">{children}</main>
  </div>
);

const RISPManagerLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex min-h-screen bg-slate-50">
    <aside className="w-64 bg-white border-r border-slate-200 p-6 flex flex-col shadow-sm">
      <div className="flex items-center gap-2 mb-10 text-sky-600">
        <Wifi size={24} />
        <h1 className="text-xl font-bold tracking-tight text-slate-900">SmartWiFi</h1>
      </div>
      <nav className="flex-1 space-y-2">
        <SidebarLink to="/" icon={LayoutDashboard}>Overview</SidebarLink>
        <SidebarLink to="/subscribers" icon={Users}>Subscribers</SidebarLink>
        <SidebarLink to="/devices" icon={Smartphone}>Devices</SidebarLink>
        <SidebarLink to="/policies" icon={ShieldCheck}>Policies</SidebarLink>
        <SidebarLink to="/reports" icon={Activity}>Revenue</SidebarLink>
      </nav>
    </aside>
    <main className="flex-1 p-8 overflow-auto">{children}</main>
  </div>
);

const SubscriberLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-slate-50 flex flex-col">
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-2 text-sky-600">
        <Wifi size={20} />
        <span className="font-black text-slate-900">MY WIFI</span>
      </div>
      <div className="flex items-center gap-4">
        <Bell size={20} className="text-slate-400" />
        <div className="w-8 h-8 rounded-full bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-600 text-xs font-bold">PW</div>
      </div>
    </header>
    <main className="flex-1 p-4 sm:p-8 max-w-2xl mx-auto w-full">{children}</main>
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 h-16 flex items-center justify-around px-4">
       <Link to="/" className="flex flex-col items-center gap-1 text-sky-600"><Zap size={20} /><span className="text-[10px] font-bold">Status</span></Link>
       <Link to="/plans" className="flex flex-col items-center gap-1 text-slate-400"><CreditCard size={20} /><span className="text-[10px] font-bold">Buy</span></Link>
       <Link to="/profile" className="flex flex-col items-center gap-1 text-slate-400"><User size={20} /><span className="text-[10px] font-bold">Profile</span></Link>
       <Link to="/help" className="flex flex-col items-center gap-1 text-slate-400"><HelpCircle size={20} /><span className="text-[10px] font-bold">Help</span></Link>
    </nav>
  </div>
);

// --- ROUTES ---

const SuperAdminRoutes = () => (
  <Routes>
    <Route path="/" element={<SuperAdminDashboard />} />
    <Route path="/settings" element={<Settings />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

const RISPManagerRoutes = () => (
  <Routes>
    <Route path="/" element={<RISPManagerDashboard />} />
    <Route path="/subscribers" element={<Subscribers />} />
    <Route path="/devices" element={<DeviceManagement />} />
    <Route path="/policies" element={<Policies />} />
    <Route path="/reports" element={<Reports />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

const SubscriberRoutes = () => (
  <Routes>
    <Route path="/" element={<SubscriberPortal />} />
    <Route path="/plans" element={<PlanSelection />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;
