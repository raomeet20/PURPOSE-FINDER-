
import React, { useState, useEffect } from 'react';

interface RazorpayModalProps {
  amount: number;
  onSuccess: () => void;
  onCancel: () => void;
}

export const RazorpayModal: React.FC<RazorpayModalProps> = ({ amount, onSuccess, onCancel }) => {
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  const handlePay = () => {
    setStatus('processing');
    setTimeout(() => {
      setStatus('success');
      setTimeout(onSuccess, 1500);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-[#1a1c24] w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl border border-white/5 animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="bg-[#2a2e3b] p-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-lg">P</div>
            <div>
              <h4 className="text-white font-bold text-sm">Purpose Finder AI</h4>
              <p className="text-white/40 text-[10px] uppercase tracking-wider">Life Architecture Fee</p>
            </div>
          </div>
          <button onClick={onCancel} className="text-white/40 hover:text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-8 space-y-8">
          <div className="text-center">
            <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Total Amount</p>
            <h3 className="text-3xl font-bold text-white">₹{amount}.00</h3>
          </div>

          {status === 'idle' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Select Payment Method</p>
                <div className="grid grid-cols-1 gap-3">
                  <div className="bg-[#2a2e3b] p-4 rounded-xl flex items-center justify-between border border-blue-500/30">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/5 rounded flex items-center justify-center">💳</div>
                      <span className="text-sm font-medium text-white">Cards (Visa, Master, etc.)</span>
                    </div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  </div>
                  <div className="bg-[#2a2e3b] p-4 rounded-xl flex items-center gap-3 opacity-50 grayscale cursor-not-allowed">
                    <div className="w-8 h-8 bg-white/5 rounded flex items-center justify-center">🏦</div>
                    <span className="text-sm font-medium text-white">UPI / Netbanking</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={handlePay}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-900/20 uppercase tracking-widest text-xs"
              >
                Pay Now
              </button>
            </div>
          )}

          {status === 'processing' && (
            <div className="py-12 flex flex-col items-center space-y-4">
              <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
              <p className="text-white/60 text-sm font-medium animate-pulse">Communicating with Bank...</p>
            </div>
          )}

          {status === 'success' && (
            <div className="py-12 flex flex-col items-center space-y-4 animate-in zoom-in duration-500">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              <p className="text-white font-bold text-lg">Payment Successful</p>
              <p className="text-white/40 text-xs uppercase tracking-widest">Initializing Synthesis</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#12141a] p-4 flex items-center justify-center gap-2 opacity-30">
          <span className="text-[9px] font-bold uppercase tracking-widest">Secured by Razorpay</span>
          <div className="w-1 h-1 bg-white rounded-full"></div>
          <span className="text-[9px] font-bold uppercase tracking-widest">SSL Encrypted</span>
        </div>
      </div>
    </div>
  );
};
