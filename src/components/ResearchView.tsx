import React from 'react';
import { BookOpen, Award, GraduationCap, Users, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

export const ResearchView: React.FC = () => {
  return (
    <div className="py-16 px-6 md:px-12 lg:px-24 bg-brand-cream/30 space-y-16 max-w-7xl mx-auto font-sans">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Research & Academics</span>
        <h1 className="font-serif-title text-4xl sm:text-5xl font-bold text-brand-charcoal">
          Training & Research Division
        </h1>
        <p className="text-slate-600 text-sm">
          A licensed clinical platform promoting psychometric research, cognitive enhancement science, and professional observerships.
        </p>
        <div className="h-[2px] w-20 bg-brand-gold mx-auto mt-4"></div>
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Internship and Observership Cards */}
        <div className="lg:col-span-8 space-y-8">
          <h2 className="font-serif-title text-3xl font-bold text-brand-teal">Clinical Training Programs</h2>
          
          <div className="space-y-6">
            {/* Program 1: Observership */}
            <div className="bg-white border border-brand-sage/20 p-6 rounded-2xl shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-brand-gold font-mono tracking-wider">Summer / Winter Cohorts</span>
                <span className="bg-brand-teal/10 text-brand-teal text-[10px] font-bold px-2 py-0.5 rounded-full">Duration: 15 Days</span>
              </div>
              <h3 className="font-serif-title text-2xl font-bold text-brand-teal">Clinical Psychology Observership</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Specifically structured for Bachelor's (B.A./B.Sc.) and early Master's (M.A./M.Sc.) psychology students. Candidates observe clinical history-taking protocols, sit in on standardized testing briefings, and study diagnostic coding (ICD-11/DSM-5-TR) indices in safe, simulated structures.
              </p>
              <div className="border-t border-brand-sage/10 pt-4 flex flex-wrap gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1"><GraduationCap className="w-4 h-4 text-brand-gold" /> Undergraduate Eligibility</span>
                <span className="flex items-center gap-1"><Users className="w-4 h-4 text-brand-gold" /> Practical Case Formulations</span>
              </div>
            </div>

            {/* Program 2: Internship */}
            <div className="bg-white border border-brand-sage/20 p-6 rounded-2xl shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-brand-gold font-mono tracking-wider">Advanced RCI Prep Cohort</span>
                <span className="bg-brand-teal/10 text-brand-teal text-[10px] font-bold px-2 py-0.5 rounded-full">Duration: 30 / 60 Days</span>
              </div>
              <h3 className="font-serif-title text-2xl font-bold text-brand-teal">Clinical Neuropsychology & Psychometrics Internship</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                An advanced cohort designed for post-graduate students, M.Phil candidates, and Psy.D. researchers. This hands-on program provides deep dives into the administration, scoring, and clinical reporting of the Wechsler Adult Intelligence Scale (WAIS-IV), Luria-Nebraska battery, and Heart Rate Variability (HRV) Biofeedback devices.
              </p>
              <div className="border-t border-brand-sage/10 pt-4 flex flex-wrap gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1"><GraduationCap className="w-4 h-4 text-brand-gold" /> Post-Graduate Eligibility</span>
                <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-brand-gold" /> Signed RCI Clinical Hours Certificate</span>
              </div>
            </div>
          </div>

          {/* Quick apply */}
          <div className="bg-brand-teal/5 border border-brand-teal/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-xs text-slate-600 leading-relaxed max-w-md">
              Are you interested in enrolling in our next Academic Cohort? Applications are reviewed by our Director, Dr. Richa Priyamvada.
            </p>
            <a
              href="mailto:info.tmcbhopal@gmail.com?subject=Inquiry regarding Academic Internship"
              className="bg-brand-teal hover:bg-brand-teal/95 text-white py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              Request Syllabus <ArrowRight className="w-4 h-4 text-brand-gold" />
            </a>
          </div>
        </div>

        {/* Right Column: Research Updates and Books */}
        <div className="lg:col-span-4 space-y-8">
          <h2 className="font-serif-title text-3xl font-bold text-brand-teal">Scientific Output</h2>
          
          <div className="bg-white border border-brand-sage/20 rounded-2xl p-6 space-y-6 shadow-sm">
            
            {/* Book Chapter card */}
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-gold/10 text-brand-gold flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-brand-gold" />
              </div>
              <h3 className="font-serif-title text-xl font-bold text-brand-teal">Books & Monographs</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Our faculty regularly drafts comprehensive text materials and guidelines focusing on Indian child guidance adaptations and rural stroke neurorehabilitation frameworks.
              </p>
              <div className="bg-brand-cream/40 p-3 rounded-lg border border-brand-sage/10 text-[11px] text-slate-600">
                <strong>Featured Publication:</strong> "A Practical Guide to Indian Child Neuropsychology Assessments" (TMC Press, Bhopal).
              </div>
            </div>

            <div className="h-[1px] bg-brand-sage/20"></div>

            {/* Research Collaborations */}
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-gold/10 text-brand-gold flex items-center justify-center">
                <Users className="w-5 h-5 text-brand-gold" />
              </div>
              <h3 className="font-serif-title text-xl font-bold text-brand-teal">Collaborations</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                We maintain ongoing academic exchange agreements and diagnostic cross-referral pathways with:
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600 pl-4 list-disc">
                <li>Senior Neurologists, AIIMS Bhopal</li>
                <li>NIMHANS Cognitive Lab alumni networks</li>
                <li>Department of Psychology, University of Delhi</li>
                <li>Leading school boards (CBSE accommodation conduits)</li>
              </ul>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
