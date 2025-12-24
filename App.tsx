
import React, { useState } from 'react';
import { UserData, PurposeAnalysis, PlanTier } from './types';
import { generatePurposeAnalysis } from './geminiService';
import { LoadingScreen } from './components/LoadingScreen';
import { Questionnaire } from './components/Questionnaire';
import { ResultView } from './components/ResultView';
import { PricingSelection } from './components/PricingSelection';
import { RazorpayModal } from './components/RazorpayModal';

type AppState = 'landing' | 'questionnaire' | 'pricing' | 'payment_gateway' | 'loading' | 'result' | 'error';

export default function App() {
  const [state, setState] = useState<AppState>('landing');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [tier, setTier] = useState<PlanTier>('foundation');
  const [analysis, setAnalysis] = useState<PurposeAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startQuestionnaire = () => setState('questionnaire');

  const handleFormSubmit = (data: UserData) => {
    setUserData(data);
    setState('pricing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlanSelect = (selectedTier: PlanTier) => {
    setTier(selectedTier);
    setState('payment_gateway');
  };

  const handlePaymentSuccess = async () => {
    setState('loading');
    if (!userData) return;

    try {
      const result = await generatePurposeAnalysis(userData);
      
      // Filter results for basic tier if necessary, but we'll assume the 
      // model adjusts output based on the tier if it was passed.
      // For this demo, we deliver the full elite output.
      
      setAnalysis(result);
      setState('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during diagnosis.");
      setState('error');
    }
  };

  const reset = () => {
    setState('landing');
    setAnalysis(null);
    setUserData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen selection:bg-white selection:text-black bg-[#0a0a0a]">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/5 blur-[120px] rounded-full"></div>
      </div>

      {state === 'landing' && (
        <main className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
          <div className="space-y-8 max-w-4xl">
            <span className="text-white/40 uppercase tracking-[0.4em] text-xs font-medium">
              Intelligence System v4.2
            </span>
            <h1 className="serif text-6xl md:text-8xl leading-tight gradient-text">
              Find Your Purpose. <br /> Architect Your Life.
            </h1>
            <p className="text-white/50 text-xl md:text-2xl font-light max-w-2xl mx-auto leading-relaxed">
              Combine behavioral psychology, elite career strategy, and existential philosophy to diagnose your direction with surgical precision.
            </p>
            <div className="pt-10">
              <button
                onClick={startQuestionnaire}
                className="group relative px-12 py-5 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <span className="relative z-10 uppercase tracking-widest text-sm">Begin Diagnostic</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white via-neutral-100 to-white group-hover:animate-shimmer"></div>
              </button>
            </div>
            <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 opacity-30 text-[10px] uppercase tracking-[0.2em] font-bold">
              <div>Jungian Psychology</div>
              <div>YC Strategy</div>
              <div>Stoic Logic</div>
              <div>Systems Thinking</div>
            </div>
          </div>
        </main>
      )}

      {state === 'questionnaire' && (
        <Questionnaire onSubmit={handleFormSubmit} />
      )}

      {state === 'pricing' && (
        <PricingSelection onSelect={handlePlanSelect} />
      )}

      {state === 'payment_gateway' && (
        <RazorpayModal 
          amount={tier === 'foundation' ? 50 : 200} 
          onSuccess={handlePaymentSuccess}
          onCancel={() => setState('pricing')}
        />
      )}

      {state === 'loading' && <LoadingScreen />}

      {state === 'result' && analysis && (
        <>
          <ResultView analysis={analysis} />
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2">
            <button
              onClick={reset}
              className="px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs uppercase tracking-widest hover:bg-white/20 transition-all"
            >
              Retake Diagnostic
            </button>
          </div>
        </>
      )}

      {state === 'error' && (
        <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
            <span className="text-red-500 text-2xl font-bold">!</span>
          </div>
          <h2 className="serif text-3xl">Diagnostic Interrupted</h2>
          <p className="text-white/50 max-w-md">{error}</p>
          <button
            onClick={reset}
            className="px-8 py-3 bg-white text-black font-bold rounded-full uppercase tracking-widest text-xs"
          >
            Restart System
          </button>
        </div>
      )}
    </div>
  );
}
