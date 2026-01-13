
import React, { useState } from 'react';
import { UserData, PurposeAnalysis, PlanTier } from './types';
import { generatePurposeAnalysis } from './geminiService';
import { LoadingScreen } from './components/LoadingScreen';
import { Questionnaire } from './components/Questionnaire';
import { ResultView } from './components/ResultView';
import { PricingSelection } from './components/PricingSelection';
import { RazorpayModal } from './components/RazorpayModal';

type AppState = 'landing' | 'questionnaire' | 'pricing' | 'payment' | 'loading' | 'result' | 'error';

export default function App() {
  const [state, setState] = useState<AppState>('landing');
  const [analysis, setAnalysis] = useState<PurposeAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [selectedTier, setSelectedTier] = useState<PlanTier | null>(null);

  const startQuestionnaire = () => {
    setState('questionnaire');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = (data: UserData) => {
    setUserData(data);
    setState('pricing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTierSelect = (tier: PlanTier) => {
    setSelectedTier(tier);
    setState('payment');
  };

  const handlePaymentSuccess = async () => {
    setState('loading');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      if (!userData) throw new Error("User data synchronization lost.");
      const result = await generatePurposeAnalysis(userData);
      setAnalysis(result);
      setState('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      console.error(err);
      setError(err.message || "The Intelligence System encountered an unexpected entropy event.");
      setState('error');
    }
  };

  const reset = () => {
    setState('landing');
    setAnalysis(null);
    setError(null);
    setUserData(null);
    setSelectedTier(null);
  };

  return (
    <div className="min-h-screen selection:bg-white selection:text-black bg-[#050505] text-[#f5f5f5]">
      {/* Dynamic Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/5 blur-[140px] rounded-full animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-600/5 blur-[140px] rounded-full animate-pulse" style={{ animationDuration: '10s' }}></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] brightness-100"></div>
      </div>

      {state === 'landing' && (
        <main className="flex flex-col items-center justify-center min-h-screen px-6 py-24 text-center animate-in fade-in duration-1000">
          <div className="space-y-12 max-w-5xl">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-white/40 uppercase tracking-[0.4em] text-[10px] font-semibold">
                Architecture Protocol v4.5.2
              </span>
              <h1 className="serif text-6xl md:text-9xl leading-[1.1] gradient-text tracking-tight">
                Design Your <br /> Destiny.
              </h1>
            </div>
            
            <p className="text-white/40 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
              A high-precision alignment system synthesizing Jungian depth, Stoic logic, and strategic life-path engineering.
            </p>

            <div className="pt-8">
              <button
                onClick={startQuestionnaire}
                className="group relative px-14 py-6 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-[1.02] active:scale-95 shadow-2xl shadow-white/10"
              >
                <span className="relative z-10 uppercase tracking-[0.2em] text-xs">Start Life Diagnostic</span>
                <div className="absolute inset-0 bg-gradient-to-r from-neutral-200 via-white to-neutral-200 group-hover:animate-shimmer translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              </button>
            </div>
          </div>
        </main>
      )}

      {state === 'questionnaire' && (
        <Questionnaire onSubmit={handleFormSubmit} />
      )}

      {state === 'pricing' && (
        <PricingSelection onSelect={handleTierSelect} />
      )}

      {state === 'payment' && selectedTier && (
        <RazorpayModal 
          amount={selectedTier === 'foundation' ? 99 : 400} 
          onSuccess={handlePaymentSuccess} 
          onCancel={() => setState('pricing')} 
        />
      )}

      {state === 'loading' && <LoadingScreen />}

      {state === 'result' && analysis && (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <ResultView analysis={analysis} />
          <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50">
            <button
              onClick={reset}
              className="px-8 py-3 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-full text-[10px] uppercase tracking-[0.3em] text-white/50 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all shadow-2xl"
            >
              Reset Intelligence Session
            </button>
          </div>
        </div>
      )}

      {state === 'error' && (
        <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center space-y-8 animate-in zoom-in-95 duration-500">
          <div className="w-20 h-20 rounded-full bg-red-500/5 flex items-center justify-center border border-red-500/20">
            <span className="text-red-500 text-3xl font-light">!</span>
          </div>
          <div className="space-y-2">
            <h2 className="serif text-4xl">System Error</h2>
            <p className="text-white/40 max-w-md mx-auto text-sm leading-relaxed">{error}</p>
          </div>
          <button
            onClick={reset}
            className="px-10 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-full uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all"
          >
            Reconnect to System
          </button>
        </div>
      )}
    </div>
  );
}
