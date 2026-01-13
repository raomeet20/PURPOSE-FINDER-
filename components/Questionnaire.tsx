
import React, { useState, useEffect } from 'react';
import { UserData } from '../types';

interface Field {
  name: string;
  label: string;
  placeholder: string;
  type: 'text' | 'textarea';
  tooltip: string;
}

interface Step {
  id: string;
  label: string;
  fields: Field[];
}

interface QuestionnaireProps {
  onSubmit: (data: UserData) => void;
}

const STEPS: Step[] = [
  {
    id: 'identity',
    label: 'Foundation',
    fields: [
      { 
        name: 'age', 
        label: 'Demographic Context', 
        placeholder: 'e.g. 29, Mumbai', 
        type: 'text',
        tooltip: 'Biological anchoring helps the system calculate life-cycle trajectory and regional constraints.'
      },
      { 
        name: 'background', 
        label: 'Current Reality', 
        placeholder: 'What is your current reality?', 
        type: 'textarea',
        tooltip: 'Before transformation, we must assess your current "mask" to find the true Self underneath.'
      },
    ]
  },
  {
    id: 'leverage',
    label: 'Inventory',
    fields: [
      { 
        name: 'skills', 
        label: 'Primary Capabilities', 
        placeholder: 'What are you uniquely skilled at?', 
        type: 'textarea',
        tooltip: 'List hard and soft assets. Distinguish between learned skills and natural wiring.'
      },
      { 
        name: 'experience', 
        label: 'Capital Invested', 
        placeholder: 'Where have you spent your hours?', 
        type: 'textarea',
        tooltip: 'Your past is a map of time-investment. Detail outcomes rather than just titles.'
      },
    ]
  },
  {
    id: 'drivers',
    label: 'Magnetism',
    fields: [
      { 
        name: 'interests', 
        label: 'Inherent Curiosity', 
        placeholder: 'What do you pursue for zero external reward?', 
        type: 'textarea',
        tooltip: 'Curiosity is an evolutionary breadcrumb toward intrinsic purpose.'
      },
      { 
        name: 'energyPatterns', 
        label: 'Flow Dynamics', 
        placeholder: 'What drains you? What charges you?', 
        type: 'textarea',
        tooltip: 'Life architecture requires ruthlessly minimizing energy leaks.'
      },
    ]
  },
  {
    id: 'friction',
    label: 'Obstacles',
    fields: [
      { 
        name: 'frustrations', 
        label: 'Existential Pain', 
        placeholder: 'What keep you awake?', 
        type: 'textarea',
        tooltip: 'Your greatest frustrations are often your most vital unexpressed purposes.'
      },
      { 
        name: 'constraints', 
        label: 'External Friction', 
        placeholder: 'Money, health, obligations...', 
        type: 'textarea',
        tooltip: 'A Stoic requirement. We must map variables you cannot control to optimize what you can.'
      },
    ]
  },
  {
    id: 'vision',
    label: 'Trajectory',
    fields: [
      { 
        name: 'lifestyleDesires', 
        label: 'The Destination', 
        placeholder: 'Describe your non-negotiable ideal life...', 
        type: 'textarea',
        tooltip: 'The vision dictates the architecture. Be specific about impact, freedom, and scale.'
      },
      { 
        name: 'freeFlowText', 
        label: 'System Override', 
        placeholder: 'Anything else for the diagnostic layer?', 
        type: 'textarea',
        tooltip: 'The Collective Unconscious. If it doesn’t fit elsewhere, it belongs here.'
      },
    ]
  }
];

const TooltipIcon = ({ content }: { content: string }) => {
  const [show, setShow] = useState(false);

  return (
    <div className="relative inline-block ml-2 group">
      <button 
        type="button"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        className="w-4 h-4 rounded-full border border-white/10 text-white/20 text-[8px] flex items-center justify-center hover:border-white/40 hover:text-white transition-all cursor-help"
      >
        i
      </button>
      {show && (
        <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-3 w-56 p-4 bg-[#111] border border-white/10 text-white/60 text-[10px] leading-relaxed rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-in fade-in zoom-in-95 duration-200">
          <div className="font-bold mb-1 uppercase tracking-widest text-[8px] text-white/40">Diagnostic Note</div>
          {content}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-[#111]"></div>
        </div>
      )}
    </div>
  );
};

export const Questionnaire: React.FC<QuestionnaireProps> = ({ onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<UserData>({});
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const next = () => {
    if (currentStep < STEPS.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
        setIsTransitioning(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 300);
    } else {
      onSubmit(data);
    }
  };

  const prev = () => {
    if (currentStep > 0) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentStep(currentStep - 1);
        setIsTransitioning(false);
      }, 300);
    }
  };

  const step = STEPS[currentStep];

  return (
    <div className="max-w-3xl mx-auto w-full py-24 px-8">
      {/* Progress Header */}
      <div className="mb-20 space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-white/20 text-[10px] uppercase tracking-[0.4em] font-bold">
            Phase {currentStep + 1} of {STEPS.length}
          </span>
          <span className="text-white/40 text-[10px] font-mono tracking-tighter">
            {step.id.toUpperCase()} // ALPHA
          </span>
        </div>
        <div className="flex space-x-2">
          {STEPS.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-[1px] flex-grow rounded-full transition-all duration-700 ${idx <= currentStep ? 'bg-white shadow-[0_0_10px_rgba(255,255,255,0.3)]' : 'bg-white/10'}`}
            />
          ))}
        </div>
      </div>

      <div className={`space-y-16 transition-all duration-500 ${isTransitioning ? 'opacity-0 translate-y-4 blur-sm' : 'opacity-100 translate-y-0 blur-0'}`}>
        <h2 className="serif text-5xl md:text-6xl tracking-tight leading-none">{step.label}</h2>

        <div className="space-y-12">
          {step.fields.map(field => (
            <div key={field.name} className="space-y-4 group">
              <div className="flex items-center">
                <label className="block text-[10px] font-bold text-white/30 uppercase tracking-[0.3em] group-focus-within:text-white/70 transition-colors">
                  {field.label}
                </label>
                <TooltipIcon content={field.tooltip} />
              </div>
              {field.type === 'textarea' ? (
                <textarea
                  name={field.name}
                  rows={4}
                  placeholder={field.placeholder}
                  value={(data as any)[field.name] || ''}
                  onChange={handleInputChange}
                  className="w-full bg-transparent border-b border-white/10 p-0 py-4 text-xl focus:outline-none focus:border-white transition-all placeholder:text-white/10 resize-none font-light"
                />
              ) : (
                <input
                  type="text"
                  name={field.name}
                  placeholder={field.placeholder}
                  value={(data as any)[field.name] || ''}
                  onChange={handleInputChange}
                  className="w-full bg-transparent border-b border-white/10 p-0 py-4 text-xl focus:outline-none focus:border-white transition-all placeholder:text-white/10 font-light"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24 flex justify-between items-center">
        <button
          onClick={prev}
          disabled={currentStep === 0 || isTransitioning}
          className={`px-6 py-3 text-[10px] uppercase tracking-[0.3em] transition-all font-bold ${currentStep === 0 ? 'opacity-0 pointer-events-none' : 'text-white/30 hover:text-white'}`}
        >
          Previous
        </button>
        <button
          onClick={next}
          disabled={isTransitioning}
          className="group relative px-12 py-5 bg-white text-black font-bold rounded-full hover:bg-neutral-100 active:scale-95 transition-all uppercase tracking-[0.2em] text-[10px] shadow-2xl shadow-white/5"
        >
          {currentStep === STEPS.length - 1 ? 'Analyze Trajectory' : 'Initialize Next'}
        </button>
      </div>
    </div>
  );
};
