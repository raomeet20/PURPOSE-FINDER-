
import React, { useState } from 'react';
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
    label: 'Identify',
    fields: [
      { 
        name: 'age', 
        label: 'Age & Current Location', 
        placeholder: 'e.g. 29, Berlin', 
        type: 'text',
        tooltip: 'Biological and societal anchoring. This helps the system calculate your life-cycle trajectory and regional constraints.'
      },
      { 
        name: 'background', 
        label: 'What is your current background?', 
        placeholder: 'Briefly describe your current situation...', 
        type: 'textarea',
        tooltip: 'The "Persona" Phase. Jungian transformation requires an honest assessment of your current mask before we can reveal the true Self.'
      },
    ]
  },
  {
    id: 'leverage',
    label: 'Leverage',
    fields: [
      { 
        name: 'skills', 
        label: 'What are your hard & soft skills?', 
        placeholder: 'Coding, Negotiation, Design, etc.', 
        type: 'textarea',
        tooltip: 'Strategic Asset Inventory. Detail your skills with McKinsey-style precision—separating what you learned from what you are naturally wired for.'
      },
      { 
        name: 'experience', 
        label: 'Key work experience?', 
        placeholder: 'What have you actually spent your hours on?', 
        type: 'textarea',
        tooltip: 'Time Allocation Audit. Your past is a map of where you have invested your biological capital. Be specific about outcomes, not just titles.'
      },
    ]
  },
  {
    id: 'drivers',
    label: 'Drivers',
    fields: [
      { 
        name: 'interests', 
        label: 'What sparks intense curiosity?', 
        placeholder: 'What do you read/watch for free?', 
        type: 'textarea',
        tooltip: 'The "Ikigai" Signal. Curiosity is an evolutionary breadcrumb toward intrinsic motivation. List topics that capture your attention without external reward.'
      },
      { 
        name: 'energyPatterns', 
        label: 'Energy Patterns', 
        placeholder: 'What drains you? What puts you in flow?', 
        type: 'textarea',
        tooltip: 'Flow State Detection. Optimal life architecture requires minimizing "leaking" energy and maximizing the state where time disappears.'
      },
    ]
  },
  {
    id: 'friction',
    label: 'Friction',
    fields: [
      { 
        name: 'frustrations', 
        label: 'Main frustrations or regrets?', 
        placeholder: 'What keeps you up at night?', 
        type: 'textarea',
        tooltip: 'Pain-Meaning Conversion. Existentialism suggests our greatest frustrations are often unexpressed purposes. What you hate tells us what you value.'
      },
      { 
        name: 'constraints', 
        label: 'Current Constraints', 
        placeholder: 'Money, family, health, time...', 
        type: 'textarea',
        tooltip: 'Dichotomy of Control. A Stoic requirement. We must separate the factors you cannot change from the variables we can ruthlessly optimize.'
      },
    ]
  },
  {
    id: 'vision',
    label: 'Vision',
    fields: [
      { 
        name: 'lifestyleDesires', 
        label: 'Ideal Lifestyle?', 
        placeholder: 'Impact vs Income, Freedom vs Security...', 
        type: 'textarea',
        tooltip: 'Non-Negotiable Value Alignment. Whether you seek Stoic tranquility or High-Growth impact, the destination dictates the path.'
      },
      { 
        name: 'freeFlowText', 
        label: 'Anything else the AI should know?', 
        placeholder: 'Free-flow thoughts, specific questions...', 
        type: 'textarea',
        tooltip: 'The Collective Unconscious. Sometimes the most vital signal is the one that doesn’t fit into a box. Speak freely here.'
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
        className="w-4 h-4 rounded-full border border-white/30 text-white/30 text-[10px] flex items-center justify-center hover:border-white/60 hover:text-white transition-all cursor-help"
      >
        ?
      </button>
      {show && (
        <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-white text-black text-[11px] leading-relaxed rounded-lg shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="font-bold mb-1 uppercase tracking-widest text-[9px] opacity-60">Architect's Note</div>
          {content}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-white"></div>
        </div>
      )}
    </div>
  );
};

export const Questionnaire: React.FC<QuestionnaireProps> = ({ onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<UserData>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const next = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onSubmit(data);
    }
  };

  const prev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const step = STEPS[currentStep];

  return (
    <div className="max-w-2xl mx-auto w-full py-12 px-6">
      <div className="mb-12 flex justify-between items-center">
        <div className="flex space-x-2">
          {STEPS.map((s, idx) => (
            <div 
              key={s.id} 
              className={`h-1 w-8 rounded-full transition-all ${idx <= currentStep ? 'bg-white' : 'bg-white/10'}`}
            />
          ))}
        </div>
        <span className="text-white/40 text-xs font-mono tracking-widest uppercase">
          Step {currentStep + 1} of {STEPS.length}
        </span>
      </div>

      <h2 className="serif text-4xl mb-8 leading-tight">{step.label} Phase</h2>

      <div className="space-y-10">
        {step.fields.map(field => (
          <div key={field.name} className="space-y-3">
            <div className="flex items-center">
              <label className="block text-sm font-medium text-white/70 uppercase tracking-widest">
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
                className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:outline-none focus:border-white/30 transition-all placeholder:text-white/20 focus:ring-1 focus:ring-white/10"
              />
            ) : (
              <input
                type="text"
                name={field.name}
                placeholder={field.placeholder}
                value={(data as any)[field.name] || ''}
                onChange={handleInputChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:outline-none focus:border-white/30 transition-all placeholder:text-white/20 focus:ring-1 focus:ring-white/10"
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-16 flex justify-between items-center">
        <button
          onClick={prev}
          disabled={currentStep === 0}
          className={`px-8 py-3 rounded-full text-sm uppercase tracking-widest transition-all ${currentStep === 0 ? 'opacity-0 pointer-events-none' : 'text-white/50 hover:text-white'}`}
        >
          Back
        </button>
        <button
          onClick={next}
          className="px-10 py-3 bg-white text-black font-semibold rounded-full hover:bg-white/90 active:scale-95 transition-all uppercase tracking-widest text-sm shadow-xl shadow-white/5"
        >
          {currentStep === STEPS.length - 1 ? 'Analyze My Life' : 'Continue'}
        </button>
      </div>
    </div>
  );
};
