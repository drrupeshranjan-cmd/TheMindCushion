import React, { useEffect } from 'react';
import { EXPERTS } from '../data';
import { GraduationCap, Award, BookOpen, User, Briefcase, FileText, Calendar, ArrowRight } from 'lucide-react';

interface TeamViewProps {
  onBookAppointment: (expertId: string) => void;
  selectedExpertId?: string | null;
}

export const TeamView: React.FC<TeamViewProps> = ({ onBookAppointment, selectedExpertId }) => {
  useEffect(() => {
    if (selectedExpertId) {
      const element = document.getElementById(selectedExpertId);
      if (element) {
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);
        return () => clearTimeout(timer);
      }
    }
  }, [selectedExpertId]);

  return (
    <div className="py-16 px-6 md:px-12 lg:px-24 bg-brand-cream/30 space-y-16 max-w-7xl mx-auto font-sans">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Scientific Excellence</span>
        <h1 className="font-serif-title text-4xl sm:text-5xl font-bold text-brand-charcoal">
          Our Senior Clinical Faculty
        </h1>
        <p className="text-slate-600 text-sm">
          A team of licensed, highly competent, and award-winning clinical psychologists and neuropsychologists dedicated to evidence-based practice.
        </p>
        <div className="h-[2px] w-20 bg-brand-gold mx-auto mt-4"></div>
      </div>

      {/* RCI registered notification */}
      <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 max-w-2xl mx-auto text-xs">
        <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 font-bold">RCI</div>
        <p>
          <strong>Professional Verification Notice:</strong> All experts at The Mind Cushion hold valid licensure with the <strong>Rehabilitation Council of India (RCI)</strong>. They comply with clinical, training, and ethical guidelines specified under Indian statutory healthcare provisions.
        </p>
      </div>

      {/* Profiles Grid */}
      <div className="space-y-16">
        {EXPERTS.map((expert) => (
          <div 
            id={expert.id}
            key={expert.id}
            className="bg-white border border-brand-sage/20 rounded-3xl p-8 lg:p-12 shadow-sm hover:shadow-lg transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-12 relative overflow-hidden"
          >
            {/* Background Stamp */}
            <div className="absolute top-6 right-6 font-mono text-xs uppercase font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded border border-emerald-200">
              Licensed Professional • CRR {expert.regNo.replace('RCI CRR No. ', '')}
            </div>

            {/* Left Bio Column (Portrait + Contacts + Memberships) */}
            <div className="lg:col-span-4 space-y-6 flex flex-col items-center lg:items-start text-center lg:text-left border-b lg:border-b-0 lg:border-r border-brand-sage/20 pb-8 lg:pb-0 lg:pr-8">
              <div className="w-44 h-44 rounded-2xl overflow-hidden border border-brand-sage/40 shadow bg-slate-50">
                <img 
                  src={expert.image} 
                  alt={expert.name} 
                  className="w-full h-full object-cover grayscale-[10%]"
                />
              </div>

              <div>
                <h2 className="font-serif-title text-2xl font-bold text-brand-teal">{expert.name}</h2>
                <p className="text-xs text-slate-500 font-medium mt-1">{expert.title}</p>
                <p className="text-[11px] text-brand-gold font-bold uppercase tracking-wider mt-2 font-mono">{expert.regNo}</p>
                <p className="text-xs text-slate-400 font-semibold mt-1">{expert.experience}</p>
              </div>

              {/* Memberships */}
              <div className="w-full text-xs space-y-2">
                <h4 className="font-bold text-brand-teal uppercase tracking-wider text-[10px] flex items-center justify-center lg:justify-start gap-1">
                  <User className="w-4 h-4 text-brand-gold" /> Affiliations & Memberships
                </h4>
                <ul className="space-y-1.5 text-slate-500 list-disc pl-4 text-left">
                  {expert.memberships.map((m, idx) => (
                    <li key={idx}>{m}</li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onBookAppointment(expert.id)}
                className="w-full bg-brand-teal text-white py-2.5 rounded-xl text-xs font-bold hover:bg-brand-teal/95 shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-brand-gold" />
                Schedule slots
              </button>
            </div>

            {/* Right Biography Column */}
            <div className="lg:col-span-8 space-y-6 text-sm text-slate-600 leading-relaxed">
              {/* Profile Intro */}
              <div className="space-y-2">
                <h3 className="font-serif-title text-xl font-bold text-brand-teal flex items-center gap-1">
                  <Briefcase className="w-5 h-5 text-brand-gold" /> Biography & Philosophy
                </h3>
                <p>{expert.biography}</p>
              </div>

              {/* Academic Milestones */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-brand-cream/40 border border-brand-sage/20 p-5 rounded-2xl space-y-3">
                  <h4 className="font-bold text-brand-teal uppercase tracking-wider text-xs flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-brand-teal" /> Academic Credentials
                  </h4>
                  <ul className="space-y-2 text-xs">
                    {expert.qualifications.map((q, idx) => (
                      <li key={idx} className="border-b border-brand-sage/10 pb-1.5 last:border-b-0">
                        <strong>{q.degree}</strong> <br />
                        <span className="text-slate-500">{q.institution}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Awards */}
                <div className="bg-brand-cream/40 border border-brand-sage/20 p-5 rounded-2xl space-y-3">
                  <h4 className="font-bold text-brand-teal uppercase tracking-wider text-xs flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-brand-teal" /> Clinical Recognition
                  </h4>
                  <ul className="space-y-2 text-xs">
                    {expert.awards.map((award, idx) => (
                      <li key={idx} className="flex gap-2 items-start text-slate-600">
                        <CheckIcon />
                        <span>{award}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Research Publications & Profiles */}
              {(expert.publications.length > 0 || expert.scholarLink || expert.orcidLink) && (
                <div className="space-y-4">
                  <h3 className="font-serif-title text-xl font-bold text-brand-teal flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-brand-gold" />
                    {expert.publications.length > 0 ? "Select Publications & Scholarly Papers" : "Research Publications & Academic Profiles"}
                  </h3>
                  
                  <div className="space-y-4">
                    {expert.publications.length > 0 && (
                      <div className="space-y-3">
                        {expert.publications.map((p, idx) => (
                          <div key={idx} className="border border-brand-sage/10 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                            <span className="text-[9px] font-bold text-brand-gold uppercase tracking-wider font-mono">Published • {p.year}</span>
                            <h4 className="font-semibold text-xs text-brand-teal mt-0.5">"{p.title}"</h4>
                            <p className="text-[10px] text-slate-500 italic mt-0.5">Indexed in {p.journal}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Academic Verification Profiles */}
                    {(expert.scholarLink || expert.orcidLink) && (
                      <div className="bg-brand-cream/30 border border-brand-sage/20 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 mt-2">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 bg-brand-gold rounded-full animate-pulse shrink-0"></span>
                            <h4 className="font-sans font-bold text-slate-800 text-xs">Verify Clinical & Academic Certifications live</h4>
                          </div>
                          <p className="text-[11px] text-slate-500 font-sans leading-relaxed">
                            Review indexed research, publication metrics, citations, and full-text clinical database records.
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-3 shrink-0">
                          {expert.scholarLink && (
                            <a 
                              href={expert.scholarLink}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold py-2.5 px-4 rounded-xl text-[10px] uppercase tracking-wider transition-colors shadow-sm cursor-pointer font-mono"
                            >
                              <BookOpen className="w-3.5 h-3.5 text-sky-250" /> Scholar Profile
                            </a>
                          )}
                          {expert.orcidLink && (
                            <a 
                              href={expert.orcidLink}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center justify-center gap-2 bg-[#A6CE39] hover:bg-[#92b72f] text-white font-bold py-2.5 px-4.5 rounded-xl text-[10px] uppercase tracking-wider transition-colors shadow-sm cursor-pointer font-mono"
                            >
                              <span className="w-4 h-4 bg-white text-[#A6CE39] rounded-full inline-flex items-center justify-center text-[9px] font-serif font-black select-none leading-none shadow-sm mr-0.5">iD</span> ORCID Record
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

// Simple helper icon
const CheckIcon = () => (
  <svg className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);
