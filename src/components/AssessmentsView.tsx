import React, { useState } from 'react';
import { ASSESSMENTS } from '../data';
import { FileText, Clock, HelpCircle, Calendar, Sparkles, UserCheck, AlertCircle } from 'lucide-react';

interface AssessmentsViewProps {
  onBookAppointment: (expertId?: string) => void;
  onLaunchScreening: (type: string) => void;
}

export const AssessmentsView: React.FC<AssessmentsViewProps> = ({ 
  onBookAppointment,
  onLaunchScreening
}) => {
  const [activeTabId, setActiveTabId] = useState<string>(ASSESSMENTS[0].id);

  const activeAssessment = ASSESSMENTS.find(a => a.id === activeTabId) || ASSESSMENTS[0];

  return (
    <div className="py-16 px-6 md:px-12 lg:px-24 bg-brand-cream/30 max-w-7xl mx-auto font-sans">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Clinical Psychometrics</span>
        <h1 className="font-serif-title text-4xl sm:text-5xl font-bold text-brand-charcoal">
          Gold-Standard Standardized Assessments
        </h1>
        <p className="text-slate-600 text-sm">
          We utilize RCI-approved objective instruments, neuropsychological diagnostic batteries, and developmental observation schedules.
        </p>
        <div className="h-[2px] w-20 bg-brand-gold mx-auto mt-4"></div>
      </div>

      {/* Screenings Callout Banner */}
      <div className="bg-gradient-to-r from-brand-teal to-brand-teal/80 text-white rounded-3xl p-6 shadow-md max-w-5xl mx-auto mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <span className="text-xs uppercase font-bold text-brand-gold tracking-widest flex items-center justify-center md:justify-start gap-1">
            <Sparkles className="w-4 h-4" /> Preliminary Psychological Screening Tool
          </span>
          <h2 className="font-serif-title text-xl font-bold">Unsure which assessment fits your symptoms?</h2>
          <p className="text-[11px] text-brand-sage leading-relaxed max-w-2xl">
            Complete our standard digital psychiatric questionnaire. The Mind Cushion AI system analyses your entries and estimates severity indexes.
          </p>
        </div>
        <button
          onClick={() => onLaunchScreening('clinical')}
          className="bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90 font-bold text-xs py-3 px-5 rounded-xl uppercase tracking-wider transition-all duration-300 shrink-0 shadow-sm cursor-pointer"
        >
          Launch Online screener
        </button>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Assessment List */}
        <div className="lg:col-span-4 bg-white border border-brand-sage/20 rounded-2xl p-4 shadow-sm space-y-1">
          <span className="text-[10px] uppercase font-bold text-brand-gold tracking-wider px-3 mb-2 block font-mono">Select Assessment</span>
          {ASSESSMENTS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTabId(item.id)}
              className={`w-full text-left p-3.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-between cursor-pointer ${
                activeTabId === item.id 
                  ? 'bg-brand-teal text-white shadow-md' 
                  : 'text-brand-charcoal hover:bg-brand-teal/5 hover:text-brand-teal'
              }`}
            >
              <span>{item.name}</span>
              <span className={`text-[10px] font-mono ${activeTabId === item.id ? 'text-brand-gold' : 'text-slate-400'}`}>
                RCI-BAT
              </span>
            </button>
          ))}
        </div>

        {/* Right Side: Deep Assessment Profile */}
        <div className="lg:col-span-8 bg-white border border-brand-sage/20 rounded-3xl p-8 lg:p-10 shadow-sm space-y-8 animate-in fade-in duration-300">
          
          {/* Main Header */}
          <div className="border-b border-brand-sage/20 pb-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-gold uppercase tracking-wider font-mono">
                <FileText className="w-4 h-4 text-brand-teal" /> Standardized Diagnostics Battery
              </div>
              <h2 className="font-serif-title text-3xl font-bold text-brand-teal">{activeAssessment.name}</h2>
            </div>
            <button
              onClick={() => onBookAppointment()}
              className="bg-brand-teal text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-brand-teal/95 shadow-sm transition-all flex items-center justify-center gap-1 cursor-pointer shrink-0"
            >
              <Calendar className="w-4 h-4 text-brand-gold" />
              Schedule Test Slot
            </button>
          </div>

          {/* RCI Board Accommodations Highlight for specific LD assessments */}
          {activeAssessment.id === 'learning-disability-assessment' && (
            <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-xl flex gap-3 text-xs">
              <AlertCircle className="w-5 h-5 text-brand-gold shrink-0 mt-0.5 animate-bounce" />
              <div>
                <strong>Legal school Concessions Notice:</strong> Our assessments satisfy clinical guidelines specified by CBSE, ICSE, and Indian State Education Boards. Certificates are accepted for legal concessions like extra exam time, calculators, spelling accommodations, and scribes.
              </div>
            </div>
          )}

          {/* Tagline & Overview */}
          <div className="space-y-3 bg-brand-cream/30 border border-brand-sage/10 p-5 rounded-2xl">
            <span className="text-[9px] font-mono text-brand-gold uppercase tracking-widest font-bold">Clinical Description</span>
            <p className="font-serif-title text-lg font-medium text-brand-teal italic">
              "{activeAssessment.tagline}"
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
              {activeAssessment.overview}
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            
            {/* Target Audience */}
            <div className="space-y-2 text-xs">
              <h4 className="font-serif-title text-base font-bold text-brand-teal flex items-center gap-1">
                <UserCheck className="w-4 h-4 text-brand-gold" /> Targeted Patient Profiling
              </h4>
              <p className="text-slate-500 leading-relaxed">
                {activeAssessment.targetAudience}
              </p>
            </div>

            {/* Logistics details */}
            <div className="space-y-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200/50">
              <h4 className="font-semibold uppercase text-brand-gold tracking-wider">Logistical Specifications</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">Typical Duration</span>
                  <strong className="text-brand-teal text-xs flex items-center gap-1 mt-1">
                    <Clock className="w-3.5 h-3.5 text-brand-gold" /> {activeAssessment.duration}
                  </strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">Delivery Location</span>
                  <strong className="text-brand-teal text-xs flex items-center gap-1 mt-1">
                    {activeAssessment.deliveryType}
                  </strong>
                </div>
              </div>
            </div>

          </div>

          {/* Symptoms Addressed list */}
          <div className="space-y-3">
            <h3 className="font-serif-title text-lg font-bold text-brand-teal">Diagnostic Indications Explored</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
              {activeAssessment.symptomsAddressed.map((sym, index) => (
                <div key={index} className="flex gap-2 items-start bg-rose-50/20 p-2.5 rounded-lg border border-rose-500/10">
                  <span className="text-rose-500 shrink-0">•</span>
                  <span>{sym}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step-by-Step Evaluation Protocol */}
          <div className="space-y-4">
            <h3 className="font-serif-title text-lg font-bold text-brand-teal">The Testing Protocol</h3>
            <div className="space-y-2">
              {activeAssessment.process.map((step, index) => (
                <div key={index} className="flex gap-3 items-start text-xs text-slate-600 bg-brand-cream/20 p-3 rounded-xl border border-brand-sage/10">
                  <span className="w-5 h-5 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center font-bold text-[10px]">
                    0{index + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Assessment Specific FAQ */}
          <div className="space-y-4 pt-4 border-t border-brand-sage/20">
            <h3 className="font-serif-title text-lg font-bold text-brand-teal flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-brand-gold" /> Frequently Asked Questions
            </h3>
            {activeAssessment.faq.map((f, idx) => (
              <div key={idx} className="border border-brand-sage/15 p-4 rounded-xl bg-slate-50/50 text-xs">
                <h4 className="font-bold text-brand-teal leading-snug">Q. {f.question}</h4>
                <p className="text-slate-500 mt-1.5 pl-4 leading-relaxed">
                  {f.answer}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
};
