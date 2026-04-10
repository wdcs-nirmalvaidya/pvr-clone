"use client";

import { useState, useEffect } from "react";

interface WalletModalProps {
  total: number;
  onClose: () => void;
  onBookingSuccess: (email: string) => Promise<void>;
  isBooking: boolean;
}

export default function WalletModal({ total, onClose, onBookingSuccess, isBooking }: WalletModalProps) {
  const [balance, setBalance] = useState(0);
  const [amountToAdd, setAmountToAdd] = useState("");
  const [step, setStep] = useState<"wallet" | "success">("wallet");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const savedBalance = localStorage.getItem("walletBalance");
    if (savedBalance) {
      setBalance(parseFloat(savedBalance));
    }
  }, []);

  const handleAddMoney = () => {
    const amount = parseFloat(amountToAdd);
    if (isNaN(amount) || amount <= 0) return;
    const newBalance = balance + amount;
    setBalance(newBalance);
    localStorage.setItem("walletBalance", newBalance.toString());
    setAmountToAdd("");
  };

  const handlePay = () => {
    if (balance < total) return;
    const newBalance = balance - total;
    setBalance(newBalance);
    localStorage.setItem("walletBalance", newBalance.toString());
    setStep("success");
  };

  const handleSendEmail = async () => {
    if (!email || !email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    await onBookingSuccess(email);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 shadow-2xl backdrop-blur-xl z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden relative shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] border border-white/40 flex flex-col animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
        
        {/* Header */}
        <div className="bg-[#0f172a] p-8 text-white flex justify-between items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full translate-x-10 -translate-y-10"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-black tracking-tighter flex items-center gap-2">
              <span className="text-amber-400">PVR</span>
              <span className="font-light opacity-50">Pay</span>
            </h3>
            <p className="text-[10px] uppercase tracking-[0.2em] font-black opacity-40 mt-1">Secure Digital Vault</p>
          </div>
          <button onClick={onClose} className="bg-white/10 hover:bg-white/20 p-2.5 rounded-2xl transition-all hover:rotate-90 relative z-10">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="p-8 pb-10 space-y-10">
          {step === "wallet" ? (
            <>
              {/* Balance Section */}
              <div className="glass-dark rounded-3xl p-8 border border-slate-200/5 shadow-premium flex justify-between items-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#0f172a] opacity-40 mb-1">Total Balance</p>
                  <p className="text-4xl font-black tracking-tighter text-[#0f172a]">₹{balance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
                </div>
                <div className="w-14 h-14 bg-white/80 rounded-2xl flex items-center justify-center shadow-lg border border-white relative z-10">
                  <svg className="w-7 h-7 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                </div>
              </div>

              {/* Add Money Section */}
              <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Quick Recharge</p>
                  <p className="text-[10px] font-black text-amber-600 uppercase">Instant Credit</p>
                </div>
                <div className="flex gap-3">
                  <div className="relative flex-grow">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-[#0f172a]">₹</span>
                    <input 
                      type="number"
                      placeholder="0.00"
                      value={amountToAdd}
                      onChange={(e) => setAmountToAdd(e.target.value)}
                      className="w-full pl-10 pr-5 py-4 bg-gray-50 border-2 border-transparent rounded-[1.2rem] text-sm font-black focus:outline-none focus:bg-white focus:border-amber-400 transition-all shadow-inner"
                    />
                  </div>
                  <button 
                    onClick={handleAddMoney}
                    className="px-8 py-4 bg-[#0f172a] text-white text-[10px] font-black uppercase tracking-widest rounded-[1.2rem] hover:bg-black transition-all shadow-xl shadow-slate-900/10 active:scale-95"
                  >
                    Load
                  </button>
                </div>
              </div>

              {/* Payment Summary & Action */}
              <div className="pt-8 border-t border-dashed border-slate-200 space-y-6">
                <div className="flex justify-between items-end px-1">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Payable Now</span>
                    <span className="text-3xl font-black tracking-tighter text-[#0f172a]">₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="text-right">
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase ${balance >= total ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                      {balance >= total ? 'Funds Available' : 'Short of ₹' + (total - balance).toFixed(2)}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={handlePay}
                  disabled={balance < total}
                  className={`w-full py-5 text-[11px] font-black uppercase tracking-[0.25em] rounded-[1.4rem] transition-all transform active:scale-[0.98] flex items-center justify-center gap-3 shadow-2xl ${balance >= total ? 'bg-amber-400 text-black shadow-amber-200/50 hover:bg-amber-500 hover:-translate-y-1' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                >
                  <span>Complete Payment</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Success State */}
              <div className="text-center space-y-8 animate-in slide-in-from-bottom-8 duration-700">
                <div className="relative mx-auto w-24 h-24">
                  <div className="absolute inset-0 bg-green-400/20 blur-2xl rounded-full animate-pulse"></div>
                  <div className="relative w-24 h-24 bg-green-500 rounded-[2rem] flex items-center justify-center shadow-xl shadow-green-500/20 rotate-12 group-hover:rotate-0 transition-transform">
                    <svg className="w-12 h-12 text-white animate-in zoom-in-50 duration-500 delay-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-3xl font-black tracking-tighter text-[#0f172a]">Transaction Success</h4>
                  <p className="text-[10px] text-gray-400 font-black mt-2 uppercase tracking-[0.3em]">Billing Confirmed • Ref #PVR-{(Math.random() * 100000).toFixed(0)}</p>
                </div>

                <div className="bg-[#f8fafc] rounded-[2rem] p-8 border border-slate-100 space-y-6 text-left relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-slate-200/30 blur-2xl rounded-full translate-x-10 -translate-y-10"></div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 relative z-10">Ticket Delivery</p>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed relative z-10">Where should we send your digital collector's ticket and booking QR code?</p>
                  
                  <div className="relative z-10">
                    <input 
                      type="email"
                      placeholder="alex@premium.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-6 py-4 bg-white border-2 border-slate-100 rounded-[1.2rem] text-sm font-black focus:outline-none focus:border-amber-400 transition-all shadow-sm"
                    />
                  </div>
                  
                  <button 
                    onClick={handleSendEmail}
                    disabled={isBooking}
                    className={`w-full py-5 text-[11px] font-black uppercase tracking-[0.25em] rounded-[1.4rem] transition-all transform active:scale-[0.98] flex items-center justify-center gap-3 shadow-xl ${isBooking ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-black hover:-translate-y-1 shadow-slate-900/20'}`}
                  >
                    <span>{isBooking ? 'Finalizing...' : 'Issue Tickets'}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 19l7-7-7-7M5 12h14" /></svg>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-5 bg-[#f8fafc] border-t border-slate-100 text-center">
          <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.4em]">Military Grade Encryption • 256-bit Secure Session</p>
        </div>
      </div>
    </div>
  );
}
