import React from 'react';
import { Shield, Lock, Eye, Building2, Landmark, HelpCircle, Users } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="py-16 px-6 md:px-12 lg:px-24 bg-brand-cream/30 space-y-16 max-w-7xl mx-auto">
      
      {/* Intro Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Our Foundation</span>
        <h1 className="font-serif-title text-4xl sm:text-5xl font-bold text-brand-charcoal">
          The Story of The Mind Cushion
        </h1>
        <div className="h-[2px] w-20 bg-brand-gold mx-auto mt-4"></div>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed pt-2">
          Providing high-fidelity psychology and clinical neuropsychology care in Bhopal since 2020.
        </p>
      </div>

      {/* Main Story & Origins */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 text-sm text-slate-600 leading-relaxed">
          <h2 className="font-serif-title text-3xl font-bold text-brand-teal">Our Origins & Purpose</h2>
          <p>
            Founded in Bhopal in the milestone year of <strong>2020</strong> by <strong>Dr. Richa Priyamvada</strong>, <strong>The Mind Cushion</strong> was established to bridge a critical healthcare void in Central India: the need for fully integrated, standardized clinical neuropsychology assessments and non-pharmacological therapeutic interventions.
          </p>
          <p>
            Recognizing that mental wellness requires a convergence of physical brain diagnostics and structured emotional counseling, we designed a space that serves as a protective cushion—a secure sanctuary where clinical precision meets deep psychological warmth.
          </p>
          <p>
            Over the years, we have evolved into Bhopal's gold-standard clinic for learning disabilities diagnostics, adult psychotherapy, stroke neuro-rehabilitation, and modern HRV biofeedback, matching protocols followed by global giants like the Mayo Clinic.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white border border-brand-sage/30 rounded-2xl p-6 shadow-sm space-y-4">
            <span className="text-[10px] uppercase font-bold text-brand-gold tracking-wider font-mono">TMC Fast Facts</span>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-brand-cream/50 rounded-xl">
                <span className="text-xl font-bold text-brand-teal block">2020</span>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Established</p>
              </div>
              <div className="p-3 bg-brand-cream/50 rounded-xl">
                <span className="text-xl font-bold text-brand-teal block">10,000+</span>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Clinical Hours</p>
              </div>
              <div className="p-3 bg-brand-cream/50 rounded-xl">
                <span className="text-xl font-bold text-brand-teal block">100%</span>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">RCI Registered</p>
              </div>
              <div className="p-3 bg-brand-cream/50 rounded-xl">
                <span className="text-xl font-bold text-brand-teal block">4.9 ★</span>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Google Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RCI Licensure & Medical Ethics */}
      <section className="bg-white rounded-3xl p-8 border border-brand-sage/20 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-3">
          <div className="w-12 h-12 rounded-xl bg-brand-teal/5 text-brand-teal flex items-center justify-center">
            <Shield className="w-6 h-6 text-brand-gold" />
          </div>
          <h3 className="font-serif-title text-2xl font-bold text-brand-teal">Strict Medical & Clinical Ethics</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            We operate fully in compliance with the Rehabilitation Council of India (RCI) Act of 1992, guaranteeing standardized clinical competence.
          </p>
        </div>

        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-slate-600 leading-relaxed">
          <div className="space-y-2">
            <h4 className="font-bold text-brand-teal text-sm flex items-center gap-1">
              <Lock className="w-4 h-4 text-brand-gold" /> Complete Confidentiality
            </h4>
            <p>
              All patient information, case logs, diagnostic test metrics, and session summaries are stored in encrypted environments. We do not share logs with unauthorized academic or medical entities under any condition.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-brand-teal text-sm flex items-center gap-1">
              <Eye className="w-4 h-4 text-brand-gold" /> RCI Legal Compliance
            </h4>
            <p>
              All evaluations for learning disabilities (Dyslexia), childhood ADHD, IQ accommodations, and cognitive deficits are personally signed by RCI registered Clinical Psychologists, making them valid in judicial and academic structures.
            </p>
          </div>
        </div>
      </section>

      {/* Campus Infrastructure */}
      <div className="space-y-8">
        <div className="max-w-xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Infrastructure & Suite</span>
          <h2 className="font-serif-title text-3xl font-bold text-brand-teal">The Healing Sanctuary</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Our campus is specifically engineered to reduce neurodivergent sensory stress and guarantee diagnostic comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-brand-sage/20 space-y-3">
            <Building2 className="w-8 h-8 text-brand-teal" />
            <h3 className="font-serif-title text-lg font-bold text-brand-teal">Low-Stimulus Rooms</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Equipped with soft, diffused warm lighting, neutral noise walls, and zero sharp geometries. Specially optimized for children on the Autism spectrum and ADHD patients.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brand-sage/20 space-y-3">
            <Landmark className="w-8 h-8 text-brand-teal" />
            <h3 className="font-serif-title text-lg font-bold text-brand-teal">Soundproof Therapy Cabins</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Equipped with elite medical acoustic damping insulation (Class A rating) ensuring that your therapeutic discussions remain strictly private and free of exterior Bhopal street noise.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brand-sage/20 space-y-3">
            <HelpCircle className="w-8 h-8 text-brand-teal" />
            <h3 className="font-serif-title text-lg font-bold text-brand-teal">Biofeedback Lab Suite</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Features real-time computer-aided biological monitors (HRV, EMG, GSR) coupled with comfortable high-ergonomic reclined armchairs designed to facilitate parasympathetic rest states.
            </p>
          </div>
        </div>
      </div>

      {/* Facility Gallery Mock */}
      <div className="space-y-6">
        <h3 className="font-serif-title text-2xl font-bold text-brand-teal text-center">TMC Campus Gallery</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=300", title: "Consultation Lounge" },
            { img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=300", title: "Testing Suite" },
            { img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=300", title: "Seminar Room" },
            { img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=300", title: "Child Guidance Area" }
          ].map((item, index) => (
            <div key={index} className="relative h-44 rounded-xl overflow-hidden border border-brand-sage/20 group shadow-sm">
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-brand-teal/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold font-serif-title">
                {item.title}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
