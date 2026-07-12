import React, { useState } from 'react';
import { SPECIALITY_CLINICS } from '../data';
import { Brain, HeartPulse, ShieldAlert, CheckSquare, MessageSquareCode, Calendar, HelpCircle } from 'lucide-react';

interface ServicesViewProps {
  onBookAppointment: (expertId?: string) => void;
  selectedServiceId: string | null;
}

export const ServicesView: React.FC<ServicesViewProps> = ({ 
  onBookAppointment,
  selectedServiceId 
}) => {
  const [activeServiceId, setActiveServiceId] = useState<string>(selectedServiceId || SPECIALITY_CLINICS[0].id);

  const activeService = SPECIALITY_CLINICS.find(c => c.id === activeServiceId) || SPECIALITY_CLINICS[0];

  return (
    <div className="py-16 px-6 md:px-12 lg:px-24 bg-brand-cream/30 max-w-7xl mx-auto font-sans">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Our Specialties</span>
        <h1 className="font-serif-title text-4xl sm:text-5xl font-bold text-brand-charcoal">
          Clinical & Neuropsychological Services
        </h1>
        <p className="text-slate-600 text-sm">
          Select a speciality below to explore standard diagnostic indications, non-pharmacological clinical approaches, and patient guidelines.
        </p>
        <div className="h-[2px] w-20 bg-brand-gold mx-auto mt-4"></div>
      </div>

      {/* Grid Layout: Left selector, Right details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Services Navigation Rail */}
        <div className="lg:col-span-4 bg-white border border-brand-sage/20 rounded-2xl p-4 shadow-sm space-y-1">
          <span className="text-[10px] uppercase font-bold text-brand-gold tracking-wider px-3 mb-2 block font-mono">Service Categories</span>
          {SPECIALITY_CLINICS.map((clinic) => (
            <button
              key={clinic.id}
              onClick={() => setActiveServiceId(clinic.id)}
              className={`w-full text-left p-3.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-between cursor-pointer ${
                activeServiceId === clinic.id 
                  ? 'bg-brand-teal text-white shadow-md' 
                  : 'text-brand-charcoal hover:bg-brand-teal/5 hover:text-brand-teal'
              }`}
            >
              <span>{clinic.title}</span>
              <span className={`text-[10px] uppercase font-mono ${activeServiceId === clinic.id ? 'text-brand-gold' : 'text-slate-400'}`}>
                TMC-0{SPECIALITY_CLINICS.indexOf(clinic) + 1}
              </span>
            </button>
          ))}
        </div>

        {/* Right Side: Rich Dynamic Details Panel */}
        <div className="lg:col-span-8 bg-white border border-brand-sage/20 rounded-3xl p-8 lg:p-10 shadow-sm space-y-8 animate-in fade-in duration-300">
          
          {/* Title Segment */}
          <div className="border-b border-brand-sage/20 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-brand-gold uppercase tracking-widest font-mono">Department of Clinical Science</span>
              <h2 className="font-serif-title text-3xl font-bold text-brand-teal">{activeService.title}</h2>
            </div>
            <button
              onClick={() => onBookAppointment()}
              className="bg-brand-teal text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-brand-teal/95 shadow-sm transition-all flex items-center justify-center gap-1 cursor-pointer shrink-0"
            >
              <Calendar className="w-4 h-4 text-brand-gold" />
              Schedule Clinic Slot
            </button>
          </div>

          {/* Overview */}
          <div className="space-y-3">
            <h3 className="font-serif-title text-xl font-bold text-brand-teal flex items-center gap-2">
              <Brain className="w-5 h-5 text-brand-gold" /> Service Overview
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {activeService.overview}
            </p>
          </div>

          {/* Two-Column: Symptoms vs Treatment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {/* Symptoms / Clinical Indicators */}
            <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-6 space-y-4">
              <h4 className="font-serif-title text-base font-bold text-rose-800 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-600 animate-pulse" /> Diagnostic Indications
              </h4>
              <ul className="space-y-2.5 text-xs text-rose-950">
                {activeService.symptoms.map((sym, idx) => (
                  <li key={idx} className="flex gap-2 items-start">
                    <span className="text-rose-500 shrink-0 mt-0.5">•</span>
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Structured Treatment Protocols */}
            <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-6 space-y-4">
              <h4 className="font-serif-title text-base font-bold text-emerald-800 flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-emerald-600" /> Evidence-Based Interventions
              </h4>
              <ul className="space-y-2.5 text-xs text-emerald-950">
                {activeService.treatment.map((tr, idx) => (
                  <li key={idx} className="flex gap-2 items-start">
                    <span className="text-emerald-500 shrink-0 mt-0.5">✓</span>
                    <span><strong>{tr.split(':')[0]}</strong>{tr.split(':')[1] ? `:${tr.split(':')[1]}` : ''}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Service Specific FAQ */}
          <div className="space-y-4 pt-4 border-t border-brand-sage/20">
            <h3 className="font-serif-title text-xl font-bold text-brand-teal flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-brand-gold" /> Frequently Asked Questions
            </h3>
            <div className="space-y-3">
              {activeService.faqs.map((faq, idx) => (
                <div key={idx} className="border border-brand-sage/10 p-4 rounded-xl bg-slate-50/30 text-xs">
                  <h4 className="font-bold text-brand-teal flex items-start gap-1.5 leading-snug">
                    <span className="text-brand-gold">Q.</span> {faq.question}
                  </h4>
                  <p className="text-slate-500 mt-1.5 pl-4 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
