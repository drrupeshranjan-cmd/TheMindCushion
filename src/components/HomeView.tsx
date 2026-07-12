import React, { useState } from 'react';
import { EXPERTS, SPECIALITY_CLINICS, BLOG_POSTS } from '../data';
import { TMCLogo } from './TMCLogo';
import { 
  ArrowRight, PhoneCall, Calendar, MessageSquare, Shield, ShieldCheck, 
  Award, FileText, CheckCircle2, ChevronRight, GraduationCap, Users, 
  MapPin, Mail, Sparkles, BookOpen, Clock, Star, Play, Heart, Brain, Sun
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: string, expertId?: string) => void;
  onBookAppointment: (expertId?: string) => void;
  onSelectService: (serviceId: string) => void;
  onLaunchScreening: (type: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onBookAppointment,
  onSelectService,
  onLaunchScreening
}) => {
  const [activePhilosophyTab, setActivePhilosophyTab] = useState<'philosophy' | 'vision' | 'mission'>('philosophy');
  const [activeTestimonialTab, setActiveTestimonialTab] = useState<number>(0);

  const testimonials = [
    {
      name: "Ramesh Chaturvedi",
      role: "Corporate Executive, Bhopal",
      rating: 5,
      text: "Dr. Richa completely transformed my approach to stress management. The computer-aided biofeedback sessions allowed me to literally watch my anxiety decrease. Truly a scientific and compassionate experience.",
      avatar: "RC"
    },
    {
      name: "Priya Sharma",
      role: "Parent of Student, Arera Colony",
      rating: 5,
      text: "We visited TMC for our son's concentration issues and ADHD evaluation. The child-friendly testing room and Miss Soumya's patient guidance made all the difference. The CBSE school board accommodation report they prepared was impeccable.",
      avatar: "PS"
    },
    {
      name: "Ananya Deshmukh",
      role: "Post-Stroke Recovery Patient",
      rating: 5,
      text: "After my father's stroke, his memory and personality changed. Dr. Richa's neuropsychological assessments and tailored daily memory drills brought him back to his independent self. Infinitely grateful.",
      avatar: "AD"
    }
  ];

  return (
    <div className="font-sans">
      
      {/* SECTION 1: Premium Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-teal/5 via-brand-cream to-brand-sage/5 py-24 px-6 md:px-12 lg:px-24">
        {/* Decorative background grid and circles */}
        <div className="absolute inset-0 bg-[grid-linear-360deg] opacity-5"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brand-sage/20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-brand-teal/10 blur-3xl"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-7 space-y-8 animate-in fade-in slide-in-from-left duration-700">
            {/* Trust Badging */}
            <div className="inline-flex items-center gap-2 bg-brand-teal/10 border border-brand-teal/20 text-brand-teal px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase">
              <ShieldCheck className="w-4 h-4 text-brand-gold" /> Central India's Premier Clinical Psychologist, Mental Health and Neuropsychology Clinic
            </div>

            <div className="space-y-4">
              <h1 className="font-serif-title text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-charcoal leading-none flex flex-col gap-1.5">
                <span className="block text-slate-800">Healing Minds</span>
                <span className="block text-brand-teal">Restoring Hope</span>
                <span className="block text-brand-gold font-light italic">Transforming Lives</span>
              </h1>
              
              {/* Premium Horizontal Tagline Feature Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white/70 backdrop-blur-md border border-brand-sage/20 p-3.5 rounded-2xl shadow-sm">
                <div className="flex gap-2.5 items-center">
                  <div className="w-8 h-8 bg-brand-teal/10 rounded-lg flex items-center justify-center text-brand-teal shrink-0">
                    <Brain className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-[11px] leading-tight">Healing Minds</h4>
                    <p className="text-[9px] text-slate-500 leading-none mt-0.5">Neuro-rehab & Cognitive care</p>
                  </div>
                </div>
                
                <div className="flex gap-2.5 items-center border-t sm:border-t-0 sm:border-x border-slate-100 sm:px-3 pt-2 sm:pt-0">
                  <div className="w-8 h-8 bg-brand-gold/15 rounded-lg flex items-center justify-center text-brand-gold shrink-0">
                    <Heart className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-[11px] leading-tight">Restoring Hope</h4>
                    <p className="text-[9px] text-slate-500 leading-none mt-0.5">Compassionate psychotherapy</p>
                  </div>
                </div>
                
                <div className="flex gap-2.5 items-center border-t sm:border-t-0 border-slate-100 pt-2 sm:pt-0">
                  <div className="w-8 h-8 bg-brand-teal/10 rounded-lg flex items-center justify-center text-brand-teal shrink-0">
                    <Sparkles className="w-4 h-4 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-[11px] leading-tight">Transforming Lives</h4>
                    <p className="text-[9px] text-slate-500 leading-none mt-0.5">Sustainable mental resilience</p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Established in 2020, <strong className="text-brand-teal">The Mind Cushion</strong> integrates state-of-the-art neuropsychological diagnostics, RCI-registered expertise, and compassionate psychotherapy. We offer clinical environments modeled after the world's leading healthcare institutes.
            </p>

            {/* Quick Diagnostic Callouts */}
            <div className="grid grid-cols-3 gap-4 border-y border-brand-sage/30 py-6">
              <div className="space-y-1">
                <span className="font-mono text-2xl font-bold text-brand-teal">15+</span>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Years Exp</p>
              </div>
              <div className="space-y-1">
                <span className="font-mono text-2xl font-bold text-brand-teal">8+</span>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Clinics</p>
              </div>
              <div className="space-y-1">
                <span className="font-mono text-2xl font-bold text-brand-teal">100%</span>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Confidential</p>
              </div>
            </div>

            {/* Premium CTA Button Row */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => onBookAppointment()}
                className="bg-brand-teal hover:bg-brand-teal/95 text-white px-6 py-3.5 rounded-xl text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-brand-gold" />
                Book Clinic Appointment
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => onLaunchScreening('mood')}
                className="bg-white hover:bg-slate-50 border border-brand-sage text-brand-teal px-6 py-3.5 rounded-xl text-sm font-semibold shadow-sm transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-brand-gold" />
                Online Psychological Screening
              </button>

              <a
                href="https://wa.me/917489293243"
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] hover:bg-[#20ba56] text-white px-6 py-3.5 rounded-xl text-sm font-semibold shadow-sm transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Intake
              </a>
              
              <a
                href="tel:+917489293243"
                className="bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 px-6 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                Emergency Contact
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center animate-in fade-in slide-in-from-right duration-700 relative">
            <div className="relative">
              {/* Premium Floating circular frames representing neural synergy */}
              <div className="absolute inset-0 bg-brand-gold rounded-full blur-3xl opacity-20 -z-10 animate-pulse"></div>
              <div className="p-8 bg-white border border-brand-sage/40 rounded-3xl shadow-2xl flex flex-col items-center max-w-sm text-center">
                <TMCLogo size={140} variant="gold" className="mb-6 drop-shadow-md" />
                <h3 className="font-serif-title text-2xl font-bold text-brand-teal">The Mind Cushion</h3>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold mt-1">EST. 2020 • BHOPAL</span>
                <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                  "Integrating rigorous neurological science with deeply human psychotherapeutic care."
                </p>
                <div className="w-full h-[1px] bg-brand-sage/20 my-4"></div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-teal">
                  <Shield className="w-4 h-4 text-brand-gold" /> RCI Registered Clinical Institution
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: Welcome to The Mind Cushion & Core Pillars */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Who We Are</span>
            <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-brand-charcoal">
              Redefining Clinical & Neuropsychological Healthcare
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We operate at the convergence of neurobiology, behavioral science, and medical ethics, ensuring individuals from toddlers to seniors receive elite-grade cognitive care.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl border border-brand-sage/30 bg-slate-100">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600" 
                  alt="Clinical Environment"
                  className="w-full h-full object-cover grayscale-[20%] hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/80 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white space-y-1">
                    <h4 className="font-serif-title text-xl font-bold">Standardized Testing Suite</h4>
                    <p className="text-xs text-brand-sage">State-of-the-art diagnostic testing room at TMC Bhopal</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content & Tab Column */}
            <div className="lg:col-span-7 space-y-8">
              {/* Tab Selector */}
              <div className="flex border-b border-brand-sage/30">
                {(['philosophy', 'vision', 'mission'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActivePhilosophyTab(tab)}
                    className={`py-3 px-6 text-sm font-semibold tracking-wider uppercase border-b-2 transition-all duration-300 cursor-pointer ${
                      activePhilosophyTab === tab 
                        ? 'border-brand-teal text-brand-teal font-bold' 
                        : 'border-transparent text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="min-h-[150px] animate-in fade-in duration-300">
                {activePhilosophyTab === 'philosophy' && (
                  <div className="space-y-4">
                    <h3 className="font-serif-title text-2xl font-bold text-brand-teal">Our Clinical Philosophy</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      At <strong className="text-brand-teal">The Mind Cushion</strong>, we reject the notion of generic treatment. Every mind has its unique architectural print. Our philosophy is rooted in evidence-based practice: providing interventions that are validated by modern neurological research and clinical trial outcomes.
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      We treat each patient with profound clinical humility and compassion, prioritizing long-term cognitive restoration over transient symptomatic suppression.
                    </p>
                  </div>
                )}

                {activePhilosophyTab === 'vision' && (
                  <div className="space-y-4">
                    <h3 className="font-serif-title text-2xl font-bold text-brand-teal">Our Vision</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      To establish The Mind Cushion as India's supreme benchmark for integrative Clinical Psychology and Neuropsychology. We envision a society where scientific, evidence-based mental healthcare is accessible, dignified, and devoid of societal prejudice.
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      By establishing world-class research associations and training suites, we aim to nourish the next generation of ethical, highly skilled RCI professionals.
                    </p>
                  </div>
                )}

                {activePhilosophyTab === 'mission' && (
                  <div className="space-y-4">
                    <h3 className="font-serif-title text-2xl font-bold text-brand-teal">Our Mission</h3>
                    <ul className="space-y-3 text-slate-600 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                        <span><strong>Standardized Diagnostics:</strong> Deploy gold-standard IQ, Neuropsychological, and Neurodevelopmental test batteries with extreme precision.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                        <span><strong>Integrative Rehabilitation:</strong> Design computer-aided biofeedback and targeted neuro-rehabilitation training to treat somatic distress and cognitive impairment.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                        <span><strong>Student & Corporate Wellness:</strong> Construct specialized mental resilience protocols for academic structures and high-burnout corporate ecosystems.</span>
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => onNavigate('/about')}
                  className="bg-brand-cream border border-brand-teal hover:bg-brand-teal/5 text-brand-teal px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer"
                >
                  Read More Our Story
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: Meet Our Experts (Dr. Richa Priyamvada & Miss Soumya Sharma) */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-brand-cream to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">RCI-Registered Specialists</span>
            <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-brand-charcoal">
              Meet Our Senior Clinical Psychologists
            </h2>
            <p className="text-slate-600 text-sm">
              Our experts hold recognized qualifications and have extensive clinical training in India's leading medical institutes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {EXPERTS.map((expert) => (
              <div 
                key={expert.id}
                className="bg-white border border-brand-sage/30 rounded-3xl p-8 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row gap-8 relative overflow-hidden"
              >
                {/* RCI Emblem Stamp */}
                <div className="absolute top-4 right-4 bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded border border-emerald-200">
                  RCI Registered
                </div>

                {/* Profile Image & Contact */}
                <div className="md:w-1/3 space-y-4 flex flex-col items-center md:items-start shrink-0">
                  <div className="w-32 h-32 md:w-full md:h-44 rounded-2xl overflow-hidden border border-brand-sage/20 shadow bg-slate-100">
                    <img 
                      src={expert.image} 
                      alt={expert.name}
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="text-center md:text-left">
                    <span className="text-[10px] font-bold text-brand-teal tracking-wider uppercase">{expert.regNo}</span>
                    <p className="text-xs text-slate-500 font-medium mt-1">{expert.experience}</p>
                  </div>
                </div>

                {/* Profile Body */}
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="font-serif-title text-2xl font-bold text-brand-teal">{expert.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{expert.title}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    "{expert.biography.slice(0, 150)}..."
                  </p>

                  {/* Qualifications */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase text-brand-gold tracking-wider mb-2 flex items-center gap-1">
                      <GraduationCap className="w-4 h-4 text-brand-teal" /> Qualifications
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {expert.qualifications.map((q, idx) => (
                        <li key={idx}>
                          <strong>{q.degree}</strong> - {q.institution}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Expertise Tags */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase text-brand-gold tracking-wider mb-2 flex items-center gap-1">
                      <Award className="w-4 h-4 text-brand-teal" /> Core Expertise
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {expert.expertise.slice(0, 3).map((exp, idx) => (
                        <span key={idx} className="bg-brand-cream text-brand-teal border border-brand-sage/40 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => onBookAppointment(expert.id)}
                      className="bg-brand-teal text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-brand-teal/95 transition-colors cursor-pointer"
                    >
                      Book Session
                    </button>
                    <button
                      onClick={() => onNavigate('team', expert.id)}
                      className="border border-brand-sage text-brand-teal hover:border-brand-teal hover:bg-brand-teal hover:text-white px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-300 cursor-pointer flex items-center gap-1 group"
                    >
                      <span>View Full Profile</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Speciality Clinics (8 Cards) */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream/50 border-y border-brand-sage/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Our Clinical Focus</span>
            <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-brand-charcoal">
              8 Dedicated Speciality Clinics
            </h2>
            <p className="text-slate-600 text-sm">
              Explore our structured service categories, designed to offer evidence-based therapeutics across all psychological domains.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPECIALITY_CLINICS.map((clinic) => (
              <div 
                key={clinic.id}
                className="bg-white border border-brand-sage/20 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-brand-teal/30 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-teal/5 text-brand-teal flex items-center justify-center group-hover:bg-brand-teal group-hover:text-white transition-all duration-300">
                    <span className="font-serif text-lg font-bold">0{SPECIALITY_CLINICS.indexOf(clinic) + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-serif-title text-xl font-bold text-brand-teal group-hover:text-brand-teal transition-colors">
                      {clinic.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed mt-2">
                      {clinic.description}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onSelectService(clinic.id)}
                  className="mt-6 text-brand-teal hover:text-brand-gold text-xs font-semibold flex items-center gap-1 group/btn cursor-pointer"
                >
                  Explore Clinic Details 
                  <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Why Choose The Mind Cushion (7 Cards) */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Commitment to Excellence</span>
            <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-brand-charcoal">
              7 Pillars of Our Practice
            </h2>
            <p className="text-slate-600 text-sm">
              We operate at the highest standards of clinical psychology, neuropsychology, and psychiatric research integration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-7 gap-4">
            {[
              { title: "Evidence-Based Care", text: "Treatments supported by modern clinical literature and empirical trials.", icon: Shield },
              { title: "RCI Registered Experts", text: "All evaluations signed by licensed, RCI credentialed psychologists.", icon: ShieldCheck },
              { title: "Confidential Care", text: "Highest levels of patient privacy following HIPAA and RCI ethics.", icon: CheckCircle2 },
              { title: "Personalized Treatment", text: "Highly tailored treatment plans rather than generic checklists.", icon: Sparkles },
              { title: "Scientific Assessments", text: "Gold-standard tests: WAIS-IV, MMPI-3, Halstead-Reitan.", icon: FileText },
              { title: "Research-Driven Practice", text: "Ongoing research collaborations and international journal outputs.", icon: BookOpen },
              { title: "Ethical Mental Healthcare", text: "Honest, transparent billing and standard clinician protocols.", icon: Award }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div 
                  key={idx}
                  className="bg-brand-cream/40 border border-brand-sage/20 rounded-xl p-5 hover:bg-brand-teal/5 transition-all duration-300 text-center flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-full bg-brand-teal/5 text-brand-teal flex items-center justify-center mx-auto">
                      <Icon className="w-5 h-5 text-brand-gold" />
                    </div>
                    <h3 className="font-serif-title text-sm font-bold text-brand-teal leading-tight">{item.title}</h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed">{item.text}</p>
                  </div>
                  <span className="text-[10px] font-mono text-brand-gold/60 mt-4 block">Pillar {idx + 1}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: Patient Journey (6 Steps) */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream/30 border-t border-brand-sage/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Our Clinical Protocol</span>
            <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-brand-charcoal">
              The 6-Step Clinical Journey
            </h2>
            <p className="text-slate-600 text-sm">
              We ensure structured progress and clinical safety through our medical journey protocol.
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-brand-sage/30 -translate-y-1/2 hidden lg:block -z-10"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
              {[
                { step: "1", title: "Book Appointment", desc: "Select a specialist or take our AI Match assistant." },
                { step: "2", title: "Clinical Assessment", desc: "Intake clinical diagnostics and gold-standard metrics." },
                { step: "3", title: "Diagnosis & Rationale", desc: "Clinical formulation and identification of root distress." },
                { step: "4", title: "Personalized Plan", desc: "Co-creating a therapeutic path and session duration goals." },
                { step: "5", title: "Therapy & Follow-up", desc: "Active psychotherapeutic sessions, biofeedback, and homework." },
                { step: "6", title: "Recovery & Well-being", desc: "Maintenance plans, relapse checks, and mental growth audits." }
              ].map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-white border border-brand-sage/20 p-5 rounded-2xl shadow-sm text-center space-y-3 hover:shadow hover:border-brand-teal/20 transition-all duration-300 relative"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-teal text-white font-mono text-xs font-bold flex items-center justify-center mx-auto absolute -top-4 left-1/2 -translate-x-1/2 border-4 border-white shadow">
                    {item.step}
                  </div>
                  <h3 className="font-serif-title text-base font-bold text-brand-teal pt-3">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Research & Academics */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Research & Training Center</span>
            <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-brand-charcoal">
              Empowering the Next Generation of Psychologists
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              <strong>The Mind Cushion</strong> is not just a clinic; we are a dedicated training ground. We conduct certified internships, clinical observerships, and neuro-rehabilitation workshops for psychology students across India. Our research actively explores heart rate variability metrics and stroke cognitive therapies.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="border border-brand-sage/20 p-4 rounded-xl bg-brand-cream/50 space-y-1">
                <BookOpen className="w-5 h-5 text-brand-gold" />
                <h4 className="font-semibold text-xs text-brand-teal">Research & Publications</h4>
                <p className="text-[11px] text-slate-500">Regular peer-reviewed indexing in national journals.</p>
              </div>
              <div className="border border-brand-sage/20 p-4 rounded-xl bg-brand-cream/50 space-y-1">
                <Users className="w-5 h-5 text-brand-gold" />
                <h4 className="font-semibold text-xs text-brand-teal">Clinical Internships</h4>
                <p className="text-[11px] text-slate-500">Structured hands-on training for post-graduate candidates.</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('/research')}
                className="bg-brand-teal text-white px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase hover:bg-brand-teal/95 transition-all cursor-pointer"
              >
                Explore Training Modules
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-brand-cream/40 border border-brand-sage rounded-2xl p-6 space-y-4">
              <h3 className="font-serif-title text-lg font-bold text-brand-teal">Recent Research Updates & Publications</h3>
              
              <div className="space-y-4">
                <div className="border-b border-brand-sage/20 pb-3">
                  <span className="text-[9px] font-bold text-brand-gold uppercase tracking-wider">Book Chapter • 2021</span>
                  <h4 className="font-semibold text-xs text-brand-teal mt-1">"Cognitive Deficits and Rehabilitation Modalities post Traumatic Brain Injury"</h4>
                  <p className="text-[10px] text-slate-500">Published in Bhopal Psychiatry Academic Anthology, Vol IV.</p>
                </div>

                <div className="border-b border-brand-sage/20 pb-3">
                  <span className="text-[9px] font-bold text-brand-gold uppercase tracking-wider">Clinical Trial • 2019</span>
                  <h4 className="font-semibold text-xs text-brand-teal mt-1">"Integrating Heart-Rate Variability Biofeedback with Mindfulness for Exam Dread"</h4>
                  <p className="text-[10px] text-slate-500">Presented at National Academy of Psychology (NAOP), Bengaluru.</p>
                </div>

                <div>
                  <span className="text-[9px] font-bold text-brand-gold uppercase tracking-wider">Workshop • Monthly Series</span>
                  <h4 className="font-semibold text-xs text-brand-teal mt-1">"Luria-Nebraska Neuropsychological Scale (LNNS) Standard Administration"</h4>
                  <p className="text-[10px] text-slate-500">Upcoming training batch for clinical psychologists and researchers.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 8: Patient Testimonials */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream/30 border-t border-brand-sage/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Genuine Success Stories</span>
            <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-brand-charcoal">
              Trusted by Hundreds in Bhopal & Beyond
            </h2>
            <div className="flex justify-center items-center gap-1 text-brand-gold mt-2">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-5 h-5 fill-brand-gold" />)}
              <span className="text-xs text-slate-500 font-bold ml-2">4.9/5 Rating (Google Reviews)</span>
            </div>
          </div>

          <div className="max-w-4xl mx-auto bg-white border border-brand-sage/30 rounded-3xl p-8 shadow-sm relative">
            <div className="absolute top-6 left-6 text-brand-sage opacity-25">
              <span className="font-serif text-8xl">“</span>
            </div>

            <div className="space-y-6 text-center animate-in fade-in duration-300 min-h-[160px]">
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed italic relative z-10 pt-4">
                "{testimonials[activeTestimonialTab].text}"
              </p>
              
              <div>
                <h4 className="font-serif-title text-lg font-bold text-brand-teal">{testimonials[activeTestimonialTab].name}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{testimonials[activeTestimonialTab].role}</p>
              </div>
            </div>

            {/* Testimonial Nav Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonialTab(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeTestimonialTab === index ? 'bg-brand-teal w-6' : 'bg-brand-sage'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: Contact & Appointment */}
      <section id="contact-appointment-section" className="py-24 px-6 md:px-12 lg:px-24 bg-white border-t border-brand-sage/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Reach Us Directly</span>
            <h2 className="font-serif-title text-3xl font-bold text-brand-charcoal">
              Contact & Clinician Directory
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              We look forward to serving your mental health needs. Visit us at our M P Nagar campus or start a digital consultation.
            </p>

            <div className="space-y-4 pt-2 text-sm text-slate-600">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <strong>Bhopal Campus Address:</strong>
                  <p className="text-xs text-slate-500 mt-1">
                    273, Gomti Villa, 4th Floor, Near Sargam Cinema, Zone-II, M P Nagar, Bhopal, Madhya Pradesh, India (PIN: 462016)
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <strong>Clinical Intake Email:</strong>
                  <p className="text-xs text-slate-500 mt-1">info.tmcbhopal@gmail.com</p>
                </div>
              </div>

              <div className="flex gap-3">
                <PhoneCall className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <strong>Phone / WhatsApp:</strong>
                  <p className="text-xs text-slate-500 mt-1">+91 74892 93243 / +91 94073 66228 (Open 10:00 AM - 8:00 PM, Mon-Sat)</p>
                </div>
              </div>
            </div>

            {/* Simulated interactive Google map of Arera Colony Bhopal */}
            <div className="h-44 border border-brand-sage/30 rounded-xl overflow-hidden shadow-sm relative bg-slate-100 flex items-center justify-center">
              <div className="text-center space-y-1 p-4">
                <MapPin className="w-6 h-6 text-brand-teal mx-auto" />
                <h4 className="font-semibold text-xs text-brand-teal">Zone-II, M P Nagar, Bhopal, MP</h4>
                <p className="text-[10px] text-slate-400">Gomti Villa, Near Sargam Cinema. Coordinates: 23.232, 77.428</p>
                <a 
                  href="https://maps.google.com/?q=The+Mind+Cushion+Bhopal" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-block text-[10px] font-bold text-brand-gold hover:underline pt-1"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Quick Intake Booking Form Column */}
          <div className="lg:col-span-7 bg-brand-cream/30 border border-brand-sage/40 rounded-3xl p-8 space-y-6">
            <div>
              <h3 className="font-serif-title text-2xl font-bold text-brand-teal">Request Call Back & Intake Slot</h3>
              <p className="text-xs text-slate-500 mt-1">Enter your details, and our clinical intake coordinator will contact you shortly.</p>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              alert("Your intake inquiry has been received with high confidentiality. Our clinical coordinator will reach you on the registered number within 2 hours.");
            }} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-slate-600 font-semibold mb-1">Full Patient Name</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Anand Sen" 
                  className="w-full p-2.5 border border-brand-sage rounded-lg bg-white" 
                />
              </div>
              <div>
                <label className="block text-slate-600 font-semibold mb-1">Mobile / WhatsApp Number</label>
                <input 
                  type="tel" 
                  required 
                  placeholder="e.g. +91 98765 43210" 
                  className="w-full p-2.5 border border-brand-sage rounded-lg bg-white" 
                />
              </div>
              <div>
                <label className="block text-slate-600 font-semibold mb-1">Contact Email</label>
                <input 
                  type="email" 
                  placeholder="e.g. anand@gmail.com" 
                  className="w-full p-2.5 border border-brand-sage rounded-lg bg-white" 
                />
              </div>
              <div>
                <label className="block text-slate-600 font-semibold mb-1">Select Clinic Category</label>
                <select className="w-full p-2.5 border border-brand-sage rounded-lg bg-white">
                  <option>Clinical Psychology Clinic</option>
                  <option>Neuropsychology Evaluation</option>
                  <option>Child Guidance Clinic</option>
                  <option>Biofeedback Suite</option>
                  <option>Student Wellness Program</option>
                  <option>Personality & IQ Testing</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-slate-600 font-semibold mb-1">Brief Description of Needs</label>
                <textarea 
                  rows={3} 
                  placeholder="Describe your symptoms or expectations (e.g. seeking ADHD assessment for class accommodations)" 
                  className="w-full p-2.5 border border-brand-sage rounded-lg bg-white" 
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-brand-teal text-white py-3 rounded-xl font-bold hover:bg-brand-teal/95 transition-colors cursor-pointer text-xs uppercase tracking-wider"
                >
                  Submit confidential request
                </button>
              </div>
            </form>
          </div>

        </div>
      </section>

    </div>
  );
};
