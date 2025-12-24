
import React from 'react';
import { PlanTier } from '../types';

interface PricingSelectionProps {
  onSelect: (tier: PlanTier) => void;
}

export const PricingSelection: React.FC<PricingSelectionProps> = ({ onSelect }) => {
  return (
    <div className="max-w-4xl mx-auto py-24 px-6 space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4">
        <span className="text-white/40 uppercase tracking-[0.3em] text-xs font-bold">Access Verification</span>
        <h2 className="serif text-5xl md:text-6xl">Unlock Your Diagnostic</h2>
        <p className="text-white/50 max-w-xl mx-auto text-lg font-light">
          Your life diagnostic is ready for synthesis. Select a tier to initialize the deep architecture protocols.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Foundation Tier */}
        <div 
          onClick={() => onSelect('foundation')}
          className="glass group p-10 rounded-[2rem] flex flex-col space-y-8 cursor-pointer hover:border-white/30 transition-all hover:-translate-y-2"
        >
          <div className="space-y-2">
            <h3 className="text-xl font-bold uppercase tracking-widest text-white/60">Foundation</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold">₹50</span>
              <span className="text-white/30 text-sm">/ diagnostic</span>
            </div>
          </div>
          
          <ul className="space-y-4 flex-grow text-sm text-white/70">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> Core Purpose Statement
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> Primary Alignment Path
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> Critical Hard Truths
            </li>
          </ul>

          <button className="w-full py-4 rounded-xl border border-white/10 group-hover:bg-white group-hover:text-black font-bold uppercase tracking-widest text-xs transition-all">
            Choose Foundation
          </button>
        </div>

        {/* Elite Tier */}
        <div 
          onClick={() => onSelect('elite')}
          className="relative glass group p-10 rounded-[2rem] flex flex-col space-y-8 cursor-pointer border-white/20 hover:border-white/50 transition-all hover:-translate-y-2 overflow-hidden shadow-2xl shadow-white/5"
        >
          <div className="absolute top-0 right-0 bg-white text-black text-[10px] font-bold uppercase tracking-tighter px-4 py-1.5 rounded-bl-xl">
            Recommended
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xl font-bold uppercase tracking-widest text-white">Elite Architecture</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold">₹200</span>
              <span className="text-white/30 text-sm">/ diagnostic</span>
            </div>
          </div>
          
          <ul className="space-y-4 flex-grow text-sm text-white/90">
            <li className="flex items-center gap-2 font-medium">
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span> Full 5-Dimension Analysis
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span> 3 Strategic Life Paths
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span> 12-Month Execution Blueprint
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span> Cognitive Bias Vector Mapping
            </li>
          </ul>

          <button className="w-full py-4 rounded-xl bg-white text-black font-bold uppercase tracking-widest text-xs transition-all shadow-lg shadow-white/10 group-hover:scale-105">
            Choose Elite Architecture
          </button>
        </div>
      </div>

      <div className="text-center">
        <p className="text-[10px] uppercase tracking-widest text-white/20">Secure Checkout via Razorpay Protocols</p>
      </div>
    </div>
  );
};
