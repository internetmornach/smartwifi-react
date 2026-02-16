
import React, { useState } from 'react';
import {
  Clock,
  Zap,
  ChevronRight,
  CheckCircle2,
  X,
  ShieldCheck,
  Smartphone,
  CreditCard,
  Crown
} from 'lucide-react';

const PLANS = [
  { id: '1h', time: '1 Hour', price: '20', desc: 'Light browsing' },
  { id: '3h', time: '3 Hours', price: '50', desc: 'Research & Studies' },
  { id: '12h', time: '12 Hours', price: '100', desc: 'Remote workday' },
  { id: '24h', time: '24 Hours', price: '150', desc: 'Full day streaming' },
  { id: '7d', time: '7 Days', price: '800', desc: 'Weekly bundle' },
  { id: '30d', time: '30 Days', price: '2500', desc: 'Monthly unlimited' },
];

const PlanSelection: React.FC = () => {
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [isPaying, setIsPaying] = useState(false);

  const handlePlanClick = (plan: any) => {
    setSelectedPlan(plan);
    setShowPremiumModal(true);
  };

  const handleMpesaPay = () => {
    setIsPaying(true);
    // Simulate STK Push
    setTimeout(() => {
      alert("M-PESA STK Push sent! Please check your phone.");
      setIsPaying(false);
      setShowPremiumModal(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-6 animate-in fade-in duration-500">
      <div className="max-w-md mx-auto w-full space-y-8">

        {/* Header */}
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Choose a Plan</h2>
          <p className="text-slate-500 font-medium">Select the duration that fits your needs.</p>
        </div>

        {/* Plan Grid */}
        <div className="grid grid-cols-1 gap-4">
          {PLANS.map((plan) => (
            <button
              key={plan.id}
              onClick={() => handlePlanClick(plan)}
              className="group bg-white p-5 rounded-3xl border border-slate-200 shadow-sm hover:border-sky-500 hover:shadow-xl hover:shadow-sky-100 transition-all flex items-center justify-between text-left active:scale-[0.98]"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-sky-50 text-slate-400 group-hover:text-sky-600 transition-colors">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{plan.time}</h4>
                  <p className="text-xs text-slate-500">{plan.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-black text-slate-900">KES {plan.price}</span>
                <ChevronRight size={18} className="text-slate-300 group-hover:text-sky-600 group-hover:translate-x-1 transition-all" />
              </div>
            </button>
          ))}
        </div>

        {/* M-PESA Footer Info */}
        <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-black text-xs">M</div>
          <p className="text-xs text-emerald-800 font-medium leading-relaxed">
            Payments are secured by **Safaricom M-PESA**. You will receive an STK Push on your phone.
          </p>
        </div>
      </div>

      {/* Premium Upgrade Modal */}
      {showPremiumModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowPremiumModal(false)}></div>

          <div className="relative bg-white w-full max-w-sm rounded-[2.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 duration-300">
            {/* Modal Close */}
            <button
              onClick={() => setShowPremiumModal(false)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 bg-slate-100 rounded-full"
            >
              <X size={16} />
            </button>

            <div className="p-8 pt-10">
              <div className="inline-flex p-3 bg-amber-100 text-amber-600 rounded-2xl mb-6">
                <Crown size={28} strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 leading-tight">Upgrade to Premium?</h3>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">Boost your experience for just <span className="font-bold text-slate-900 underline">KES 100 extra</span> per month.</p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                  <p className="text-sm font-medium text-slate-700">Multi-device support (Add 2+ devices)</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                  <p className="text-sm font-medium text-slate-700">Priority speed lanes (up to 50 Mbps)</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                  <p className="text-sm font-medium text-slate-700">Ad-free browsing & 24/7 Priority Support</p>
                </div>
              </div>

              <div className="mt-10 space-y-3">
                <button
                  onClick={handleMpesaPay}
                  disabled={isPaying}
                  className="w-full bg-amber-500 text-white font-black py-4 rounded-2xl shadow-lg shadow-amber-100 flex items-center justify-center gap-2 hover:bg-amber-600 active:scale-95 transition-all"
                >
                  {isPaying ? "Processing..." : "Go Premium & Connect"}
                  {!isPaying && <Zap size={18} />}
                </button>
                <button
                  onClick={handleMpesaPay}
                  className="w-full text-slate-400 font-bold py-3 text-sm hover:text-slate-600"
                >
                  Continue with Standard Plan
                </button>
              </div>
            </div>

            <div className="bg-slate-50 p-4 border-t border-slate-100 text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center justify-center gap-2">
                <CreditCard size={12} />
                Instant Access via M-PESA
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanSelection;
