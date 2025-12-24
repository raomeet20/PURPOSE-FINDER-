
import React, { useState, useRef } from 'react';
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
    <div className="max-w-5xl mx-auto py-24 px-6 space-y-32">
      {/* Hero Section */}
      <section className="text-center space-y-8">
        <span className="text-white/40 uppercase tracking-[0.3em] text-xs">The Blueprint of Your Existence</span>
        <h1 className="serif text-5xl md:text-7xl leading-tight gradient-text">
          {analysis.corePurposeHeadline}
        </h1>
        <div className="max-w-2xl mx-auto space-y-6">
          <p className="text-xl md:text-2xl font-light text-white/80 italic leading-relaxed">
            "{analysis.purposeStatement}"
          </p>
          
          <button 
            onClick={handleListen}
            disabled={isSpeaking && !sourceNodeRef.current}
            className={`flex items-center gap-3 mx-auto px-6 py-3 rounded-full border transition-all duration-300 ${
              isSpeaking 
              ? 'bg-white/20 border-white/40 text-white' 
              : 'border-white/10 text-white/40 hover:border-white/30 hover:text-white'
            }`}
          >
            {isSpeaking ? (
              <>
                <div className="flex gap-1">
                  <div className="w-1 h-3 bg-white animate-pulse"></div>
                  <div className="w-1 h-5 bg-white animate-pulse" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-1 h-3 bg-white animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                </div>
                <span className="text-xs uppercase tracking-widest font-bold">Stop Listening</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
                <span className="text-xs uppercase tracking-widest font-bold">Hear Your Purpose</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Deep Human Analysis */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-2xl space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Psychological Wiring</h3>
          <p className="text-white/80 leading-relaxed">{analysis.analysis.psychologicalWiring}</p>
        </div>
        <div className="glass p-8 rounded-2xl space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Skill & Leverage Map</h3>
          <p className="text-white/80 leading-relaxed">{analysis.analysis.skillLeverageMap}</p>
        </div>
        <div className="glass p-8 rounded-2xl space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Pain → Meaning</h3>
          <p className="text-white/80 leading-relaxed">{analysis.analysis.painMeaningConversion}</p>
        </div>
        <div className="glass p-8 rounded-2xl space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Energy & Flow</h3>
          <p className="text-white/80 leading-relaxed">{analysis.analysis.energyFlowTriggers}</p>
        </div>
      </section>

      {/* Confusion & Identity */}
      <section className="space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <h2 className="serif text-4xl">Why Your Life Felt Confusing Until Now</h2>
          <p className="text-white/60 leading-relaxed text-lg">
            {analysis.whyLifeFeltConfusing}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 space-y-4 border-r border-white/5 last:border-0">
            <h4 className="text-xs uppercase tracking-widest text-white/30">Who you were</h4>
            <p className="text-white/80">{analysis.whoYouAreBecoming.past}</p>
          </div>
          <div className="text-center p-8 space-y-4 border-r border-white/5 last:border-0 bg-white/5 rounded-2xl">
            <h4 className="text-xs uppercase tracking-widest text-white/30 font-bold">Who you are becoming</h4>
            <p className="text-white/90 font-medium">{analysis.whoYouAreBecoming.becoming}</p>
          </div>
          <div className="text-center p-8 space-y-4 border-r border-white/5 last:border-0">
            <h4 className="text-xs uppercase tracking-widest text-white/30">What must be left</h4>
            <p className="text-white/80">{analysis.whoYouAreBecoming.toLeaveBehind}</p>
          </div>
        </div>
      </section>

      {/* Life Paths */}
      <section className="space-y-12">
        <h2 className="serif text-4xl text-center">Architectural Paths</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {analysis.lifePaths.map((path, idx) => (
            <div key={idx} className="glass p-10 rounded-3xl flex flex-col space-y-6">
              <span className={`text-[10px] uppercase tracking-widest px-3 py-1 rounded-full w-fit ${
                path.type === 'Safe' ? 'bg-blue-900/40 text-blue-200' :
                path.type === 'High-Growth' ? 'bg-green-900/40 text-green-200' :
                'bg-purple-900/40 text-purple-200'
              }`}>
                {path.type} Path
              </span>
              <h3 className="text-2xl font-semibold">{path.role}</h3>
              <p className="text-sm text-white/60 flex-grow">{path.whyItFits}</p>
              <div className="pt-6 border-t border-white/10 space-y-4">
                <div>
                  <h5 className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Potential</h5>
                  <p className="text-sm font-medium">{path.incomePotential}</p>
                </div>
                <div>
                  <h5 className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Risk</h5>
                  <p className="text-sm text-red-400/80">{path.risksAndTradeoffs}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Execution Plan */}
      <section className="space-y-12">
        <h2 className="serif text-4xl text-center">12-Month Life Architecture</h2>
        <div className="space-y-4">
          {/* Phase 1 */}
          <div className="glass p-10 rounded-3xl grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
            <div className="md:col-span-1">
              <span className="text-3xl font-bold text-white/20">01</span>
              <h3 className="text-xl font-bold uppercase tracking-tight mt-2">Foundation</h3>
              <p className="text-xs text-white/40 mt-1 uppercase tracking-widest">Months 1-3</p>
            </div>
            <div className="md:col-span-1 space-y-4">
              <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Skills to Build</h4>
              <ul className="text-sm space-y-2 text-white/70">
                {analysis.executionPlan.months1_3.skillsToBuild.map((s, i) => <li key={i}>• {s}</li>)}
              </ul>
            </div>
            <div className="md:col-span-1 space-y-4">
              <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Habits to Install</h4>
              <ul className="text-sm space-y-2 text-white/70">
                {analysis.executionPlan.months1_3.habitsToInstall.map((s, i) => <li key={i}>• {s}</li>)}
              </ul>
            </div>
            <div className="md:col-span-1 space-y-4">
              <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Mental Models</h4>
              <ul className="text-sm space-y-2 text-white/70">
                {analysis.executionPlan.months1_3.mentalModels.map((s, i) => <li key={i}>• {s}</li>)}
              </ul>
            </div>
          </div>
          {/* Phase 2 */}
          <div className="glass p-10 rounded-3xl grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
            <div className="md:col-span-1">
              <span className="text-3xl font-bold text-white/20">02</span>
              <h3 className="text-xl font-bold uppercase tracking-tight mt-2">Momentum</h3>
              <p className="text-xs text-white/40 mt-1 uppercase tracking-widest">Months 4-6</p>
            </div>
            <div className="md:col-span-1 space-y-4">
              <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Projects</h4>
              <ul className="text-sm space-y-2 text-white/70">
                {analysis.executionPlan.months4_6.projectsToStart.map((s, i) => <li key={i}>• {s}</li>)}
              </ul>
            </div>
            <div className="md:col-span-1 space-y-4">
              <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Proof of Work</h4>
              <ul className="text-sm space-y-2 text-white/70">
                {analysis.executionPlan.months4_6.proofOfWork.map((s, i) => <li key={i}>• {s}</li>)}
              </ul>
            </div>
            <div className="md:col-span-1 space-y-4">
              <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Network</h4>
              <ul className="text-sm space-y-2 text-white/70">
                {analysis.executionPlan.months4_6.networkLeverage.map((s, i) => <li key={i}>• {s}</li>)}
              </ul>
            </div>
          </div>
          {/* Phase 3 */}
          <div className="glass p-10 rounded-3xl grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
            <div className="md:col-span-1">
              <span className="text-3xl font-bold text-white/20">03</span>
              <h3 className="text-xl font-bold uppercase tracking-tight mt-2">Leverage</h3>
              <p className="text-xs text-white/40 mt-1 uppercase tracking-widest">Months 7-12</p>
            </div>
            <div className="md:col-span-1 space-y-4">
              <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Income</h4>
              <ul className="text-sm space-y-2 text-white/70">
                {analysis.executionPlan.months7_12.incomeChannels.map((s, i) => <li key={i}>• {s}</li>)}
              </ul>
            </div>
            <div className="md:col-span-1 space-y-4">
              <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Authority</h4>
              <ul className="text-sm space-y-2 text-white/70">
                {analysis.executionPlan.months7_12.authorityBuilding.map((s, i) => <li key={i}>• {s}</li>)}
              </ul>
            </div>
            <div className="md:col-span-1 space-y-4">
              <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Scaling</h4>
              <ul className="text-sm space-y-2 text-white/70">
                {analysis.executionPlan.months7_12.scalingStrategy.map((s, i) => <li key={i}>• {s}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Hard Truths */}
      <section className="bg-white text-black p-12 md:p-20 rounded-[3rem] space-y-16">
        <div className="text-center space-y-4">
          <h2 className="serif text-4xl md:text-5xl">Hard Truths You Can't Ignore</h2>
          <p className="text-black/50 text-sm uppercase tracking-widest">The reality of your transformation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] border-b border-black/10 pb-2">The Truths</h4>
            <div className="space-y-6">
              {analysis.hardTruths.map((t, i) => (
                <div key={i} className="flex gap-4">
                  <span className="font-mono text-black/30">0{i+1}</span>
                  <p className="font-medium text-lg leading-snug">{t}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] border-b border-black/10 pb-2">The Illusions</h4>
            <div className="space-y-6">
              {analysis.illusions.map((t, i) => (
                <div key={i} className="flex gap-4">
                  <span className="font-mono text-black/30">0{i+1}</span>
                  <p className="text-black/70 italic leading-snug">"{t}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-black/5 space-y-8">
          <div className="bg-black/5 p-8 rounded-2xl">
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4">The Biggest Mistake You'll Make</h4>
            <p className="text-xl font-semibold">{analysis.biggestMistake}</p>
          </div>
          
          <div className="text-center py-12 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-black/40">One Question That Will Haunt You</h4>
            <p className="serif text-3xl md:text-4xl">{analysis.hauntingQuestion}</p>
          </div>
        </div>
      </section>

      <footer className="text-center pb-24 text-white/30 text-sm italic">
        "If you follow this path, your life will not be easier — but it will finally make sense."
      </footer>
    </div>
  );
};
