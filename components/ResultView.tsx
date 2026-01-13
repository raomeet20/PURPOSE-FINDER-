
import React, { useState, useRef, useEffect } from 'react';
import { PurposeAnalysis } from '../types';
import { generateSpeech, decodeBase64, decodeAudioData } from '../geminiService';

interface ResultViewProps {
  analysis: PurposeAnalysis;
}

export const ResultView: React.FC<ResultViewProps> = ({ analysis }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);

  const handleListen = async () => {
    if (isSpeaking) {
      if (sourceNodeRef.current) {
        sourceNodeRef.current.stop();
        setIsSpeaking(false);
      }
      return;
    }

    try {
      setIsSpeaking(true);
      const base64Audio = await generateSpeech(analysis.purposeStatement);
      
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      
      const audioData = decodeBase64(base64Audio);
      const buffer = await decodeAudioData(audioData, audioContextRef.current, 24000, 1);
      
      const source = audioContextRef.current.createBufferSource();
      source.buffer = buffer;
      source.connect(audioContextRef.current.destination);
      source.onended = () => setIsSpeaking(false);
      
      sourceNodeRef.current = source;
      source.start();
    } catch (error) {
      console.error("Audio playback error:", error);
      setIsSpeaking(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-32 px-8 space-y-48">
      {/* 01. THE REVELATION */}
      <section className="space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
        <div className="space-y-4">
          <span className="text-white/20 uppercase tracking-[0.5em] text-[10px] font-bold block">Objective Distillation</span>
          <h1 className="serif text-7xl md:text-9xl tracking-tighter leading-[0.9] gradient-text max-w-4xl">
            {analysis.corePurposeHeadline}
          </h1>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-start justify-between">
          <div className="max-w-2xl">
            <p className="text-2xl md:text-3xl font-light text-white/80 italic leading-snug border-l-2 border-white/10 pl-8">
              "{analysis.purposeStatement}"
            </p>
          </div>
          
          <button 
            onClick={handleListen}
            className={`flex items-center gap-4 px-8 py-4 rounded-full border transition-all duration-500 whitespace-nowrap ${
              isSpeaking 
              ? 'bg-white border-white text-black' 
              : 'border-white/10 text-white/40 hover:border-white/30 hover:text-white'
            }`}
          >
            {isSpeaking ? (
              <>
                <div className="flex gap-[2px]">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="w-[2px] h-3 bg-current animate-[pulse_1s_infinite]" style={{ animationDelay: `${i * 0.1}s` }}></div>
                  ))}
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Stop Briefing</span>
              </>
            ) : (
              <>
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Listen to Briefing</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* 02. DIMENSIONAL ANALYSIS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10 overflow-hidden rounded-[2rem]">
        {[
          { label: 'Wiring', content: analysis.analysis.psychologicalWiring },
          { label: 'Leverage', content: analysis.analysis.skillLeverageMap },
          { label: 'Meaning', content: analysis.analysis.painMeaningConversion },
          { label: 'Dynamics', content: analysis.analysis.energyFlowTriggers }
        ].map((item, i) => (
          <div key={i} className="bg-[#050505] p-12 space-y-6">
            <span className="text-white/20 text-[10px] uppercase tracking-[0.4em] font-bold">{item.label} Protocol</span>
            <p className="text-lg font-light text-white/70 leading-relaxed">{item.content}</p>
          </div>
        ))}
      </section>

      {/* 03. THE BECOMING */}
      <section className="space-y-24">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <h2 className="serif text-5xl tracking-tight">The Dissolution of Identity.</h2>
          <p className="text-white/40 leading-relaxed text-lg font-light">
            {analysis.whyLifeFeltConfusing}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { label: 'The Past', text: analysis.whoYouAreBecoming.past, color: 'text-white/20' },
            { label: 'The Transition', text: analysis.whoYouAreBecoming.becoming, color: 'text-white' },
            { label: 'The Sacrifice', text: analysis.whoYouAreBecoming.toLeaveBehind, color: 'text-red-500/50' }
          ].map((item, i) => (
            <div key={i} className="space-y-4">
              <span className="text-[9px] uppercase tracking-[0.4em] text-white/20 block">{item.label}</span>
              <p className={`text-xl font-light leading-snug ${item.color}`}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 04. ARCHITECTURAL PATHS */}
      <section className="space-y-16">
        <h2 className="serif text-5xl tracking-tight">Strategic Life Options.</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-[3rem] overflow-hidden">
          {analysis.lifePaths.map((path, idx) => (
            <div key={idx} className="bg-[#050505] p-12 flex flex-col space-y-8 hover:bg-white/[0.01] transition-colors">
              <div className="space-y-4">
                <span className="text-[9px] uppercase tracking-[0.4em] text-white/20 block">{path.type} Trajectory</span>
                <h3 className="text-3xl font-light tracking-tight">{path.role}</h3>
              </div>
              <p className="text-sm text-white/40 font-light leading-relaxed flex-grow">{path.whyItFits}</p>
              <div className="pt-8 space-y-4 border-t border-white/5">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest">
                  <span className="text-white/20">Scaling potential</span>
                  <span className="text-white">{path.incomePotential}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest">
                  <span className="text-white/20">Critical risk</span>
                  <span className="text-red-500/60 font-bold">{path.risksAndTradeoffs}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 05. THE HARD TRUTHS - Dosier Style */}
      <section className="bg-white text-black p-16 md:p-32 rounded-[4rem] space-y-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-32">
          <div className="space-y-12">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-30 border-b border-black/10 pb-4">Ruthless Realities</h4>
            <div className="space-y-8">
              {analysis.hardTruths.map((t, i) => (
                <div key={i} className="flex gap-6 group">
                  <span className="font-mono text-[10px] opacity-20 pt-1">0{i+1}</span>
                  <p className="font-bold text-2xl leading-[1.1]">{t}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-12">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-30 border-b border-black/10 pb-4">Deceptive Narratives</h4>
            <div className="space-y-8">
              {analysis.illusions.map((t, i) => (
                <div key={i} className="flex gap-6">
                  <span className="font-mono text-[10px] opacity-20 pt-1">0{i+1}</span>
                  <p className="text-black/60 italic text-xl leading-relaxed font-light">"{t}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-24 border-t border-black/10 text-center space-y-12">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-30">The Haunted Variable</span>
            <p className="serif text-4xl md:text-6xl tracking-tighter leading-none italic">{analysis.hauntingQuestion}</p>
          </div>
        </div>
      </section>

      <footer className="text-center py-32 opacity-20 text-[10px] uppercase tracking-[0.6em] font-bold">
        Purpose Finder AI // End of Diagnostic
      </footer>
    </div>
  );
};
