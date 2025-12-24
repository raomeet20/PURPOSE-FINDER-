
import React, { useState, useEffect } from 'react';

const MESSAGES = [
  "Initializing Human Potential Diagnostic...",
  "Analyzing Psychological Wiring...",
  "Cross-referencing Skill Leverage Maps...",
  "Identifying Cognitive Bias Vectors...",
  "Converting Pain into Meaningful Purpose...",
  "Synthesizing Stoic & Existential Frameworks...",
  "Architecting Optimal Life Trajectories...",
  "Drafting 12-Month Execution Blueprint...",
  "Simulating Hard Truth Outcomes...",
  "Finalizing Alignment Strategy..."
];

export const LoadingScreen: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Message rotation
    const messageInterval = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2800);

    // Simulated progress increment
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 98) return prev; // Hold at 98 until real data arrives
        const increment = Math.random() * 2;
        return Math.min(prev + increment, 98);
      });
    }, 400);

    return () => {
      clearInterval(messageInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-[#0a0a0a] z-50 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      {/* Decorative scanning elements */}
      <div className="scanline" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none" />
      
      {/* Central Visualizer */}
      <div className="relative w-48 h-48 mb-16 flex items-center justify-center">
        {/* Pulsing rings */}
        <div className="pulse-ring" style={{ animationDelay: '0s' }} />
        <div className="pulse-ring" style={{ animationDelay: '0.8s' }} />
        
        {/* Main Spinner Core */}
        <div className="absolute inset-0 border-[1px] border-white/5 rounded-full" />
        <div className="absolute inset-2 border-[1px] border-white/10 rounded-full animate-[spin_8s_linear_infinite]" />
        <div 
          className="absolute inset-0 border-t-[3px] border-white rounded-full animate-[spin_2s_cubic-bezier(0.5,0.1,0.5,0.9)_infinite]" 
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 30%, 0 30%)' }}
        />
        
        {/* Central Counter */}
        <div className="relative z-10">
          <div className="text-3xl font-mono font-bold tracking-tighter flicker">
            {Math.floor(progress)}<span className="text-xs ml-1 text-white/40">%</span>
          </div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-white/30 mt-1">Status</div>
        </div>

        {/* Orbiting data points */}
        <div className="absolute w-2 h-2 bg-white rounded-full animate-[ping_3s_linear_infinite]" style={{ top: '10%', left: '20%' }} />
        <div className="absolute w-1 h-1 bg-white/40 rounded-full animate-[ping_4s_linear_infinite]" style={{ bottom: '20%', right: '15%' }} />
      </div>

      {/* Progress Messaging */}
      <div className="max-w-md w-full space-y-8 relative">
        <div className="space-y-3">
          <h2 className="serif text-2xl md:text-3xl font-bold tracking-tight text-white transition-all duration-700 ease-in-out h-10">
            {MESSAGES[index]}
          </h2>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white transition-all duration-500 ease-out" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-mono text-white/30">
          <span>Module: ALPHA-09</span>
          <span className="animate-pulse">System Diagnostic Active</span>
          <span>Buffer: SYNC_OK</span>
        </div>

        <p className="text-white/40 text-xs max-w-xs mx-auto font-light leading-relaxed italic">
          Please remain present. The system is mapping your non-negotiables to available high-growth trajectories.
        </p>
      </div>

      {/* Terminal-like log snippet in corner */}
      <div className="absolute bottom-6 right-8 text-left font-mono text-[9px] text-white/20 hidden md:block">
        <div>> ATTEMPTING_CONNECTION_ESTABLISHED</div>
        <div>> RECURSIVE_PSYCH_MAP_INITIALIZED</div>
        <div>> LOG_ENTRY: {new Date().toISOString()}</div>
        <div>> STATUS: OPTIMIZING_LIFE_STRUCTURE</div>
      </div>
    </div>
  );
};
