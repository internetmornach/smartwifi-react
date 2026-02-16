
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wifi, ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@managedwifi.co.ke');
  const [password, setPassword] = useState('••••••••');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulated delay
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 relative overflow-hidden">
      {/* Abstract Background Orbs */}
      <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-sky-200/50 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 bg-indigo-100 rounded-full blur-3xl"></div>

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 relative z-10 overflow-hidden">
        <div className="p-8 pt-12 text-center">
          <div className="inline-flex p-3 bg-sky-600 rounded-2xl text-white shadow-lg shadow-sky-200 mb-6">
            <Wifi size={32} strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">SmartWiFi Control</h1>
          <p className="text-slate-500 mt-2">Administrative Dashboard Access</p>
        </div>

        <form onSubmit={handleLogin} className="p-8 space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-sky-500/20 focus-within:border-sky-500 transition-all">
              <Mail size={18} className="text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-none outline-none text-sm w-full font-medium"
                placeholder="admin@managedwifi.co.ke"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between ml-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
              <a href="#" className="text-xs font-bold text-sky-600 hover:underline">Forgot?</a>
            </div>
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-sky-500/20 focus-within:border-sky-500 transition-all">
              <Lock size={18} className="text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-transparent border-none outline-none text-sm w-full font-medium"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <div className="flex items-center gap-2 py-2">
            <input type="checkbox" id="remember" className="rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
            <label htmlFor="remember" className="text-sm text-slate-600 font-medium cursor-pointer">Stay logged in for 30 days</label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-sky-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-sky-200 hover:bg-sky-700 transition-all flex items-center justify-center gap-2 disabled:opacity-70 group"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                Authenticate Session
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-tight flex items-center justify-center gap-1.5">
            <ShieldCheck size={14} className="text-emerald-500" />
            Secured by FreeRADIUS + TLS 1.3
          </p>
        </div>
      </div>

      <p className="absolute bottom-8 text-xs text-slate-400 font-medium">
        © 2025 Managed Wi-Fi Operators. All rights reserved.
      </p>
    </div>
  );
};

export default Login;
