
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wifi, Phone, User, ArrowRight, ShieldCheck, Smartphone } from 'lucide-react';

const CaptivePortal: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'welcome' | 'signup'>('welcome');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleNext = () => {
    if (step === 'welcome') setStep('signup');
    else navigate('/plans');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-sans">
      <div className="w-full max-w-sm space-y-8 animate-in fade-in zoom-in-95 duration-500">

        {/* Branding Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex p-4 bg-sky-600 rounded-3xl text-white shadow-xl shadow-sky-200">
            <Wifi size={40} strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">SmartWiFi</h1>
          <p className="text-slate-500 font-medium">Connect to high-speed internet in Gitaru</p>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-slate-200/60 border border-slate-100">
          {step === 'welcome' ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-slate-900">Welcome back!</h2>
                <p className="text-sm text-slate-500 leading-relaxed">Your device <span className="font-mono text-sky-600 bg-sky-50 px-1.5 py-0.5 rounded">AA:BB:CC...</span> is ready to connect.</p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleNext}
                  className="w-full bg-sky-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-sky-700 transition-all shadow-lg shadow-sky-100"
                >
                  Quick Connect
                  <ArrowRight size={18} />
                </button>
                <p className="text-center text-xs text-slate-400 font-medium italic">Already have an active voucher? <button className="text-sky-600 underline">Enter here</button></p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-slate-900">Create Account</h2>
                <p className="text-sm text-slate-500">Enter details for M-PESA payments and OTP alerts.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                  <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 focus-within:ring-2 focus-within:ring-sky-500/20 transition-all">
                    <User size={18} className="text-slate-400" />
                    <input type="text" placeholder="e.g. Peter Waweru" className="bg-transparent border-none outline-none text-sm w-full font-medium" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">M-PESA Number</label>
                  <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 focus-within:ring-2 focus-within:ring-sky-500/20 transition-all">
                    <Phone size={18} className="text-slate-400" />
                    <input
                      type="tel"
                      placeholder="07XX XXX XXX"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="bg-transparent border-none outline-none text-sm w-full font-medium"
                    />
                  </div>
                </div>

                <button
                  onClick={handleNext}
                  className="w-full bg-sky-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-sky-700 transition-all shadow-lg shadow-sky-100"
                >
                  See Subscription Plans
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-center gap-4 text-slate-400">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider">
            <ShieldCheck size={14} className="text-emerald-500" />
            Secure Session
          </div>
          <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider">
            <Smartphone size={14} />
            MAC Linked
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaptivePortal;
