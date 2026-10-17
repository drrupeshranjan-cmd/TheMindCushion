import React, { useState, useMemo } from 'react';
import { EXPERTS, SPECIALITY_CLINICS, BLOG_POSTS } from '../data';
import { SERVICES_LIST, PREMIUM_PACKAGES, getIconComponent } from '../servicesData';
import { TMCLogo } from './TMCLogo';
import { 
  ArrowRight, PhoneCall, Calendar, MessageSquare, Shield, ShieldCheck, 
  Award, FileText, CheckCircle2, ChevronRight, GraduationCap, Users, 
  MapPin, Mail, Sparkles, BookOpen, Clock, Star, Play, Heart, Brain, Sun,
  Search, Video, Check
} from 'lucide-react';
import { addAppointment } from '../lib/appointmentsStore';

interface HomeViewProps {
  onNavigate: (view: string, expertId?: string) => void;
  onBookAppointment: (expertId?: string, serviceId?: string, isPackage?: boolean) => void;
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

  const CLINICS = [
    {
      id: 'psychotherapy',
      name: 'Psychotherapy & Counselling Clinic',
      description: 'Evidence-based psychotherapeutic interventions (CBT, DBT, MCT, Behaviour Therapy, Behaviour Modification, etc.) for mental health recovery.',
      iconName: 'BrainCircuit',
      badge: 'Individual Care',
      bgGradient: 'from-emerald-50/50 via-white to-emerald-50/10'
    },
    {
      id: 'assessments',
      name: 'Psychological Assessments & Diagnostics',
      description: 'Standardized clinical testing for diagnostic confirmation/clarification, deep personality profiling, and comprehensive clinical reports.',
      iconName: 'FileSpreadsheet',
      badge: 'Diagnostic Testing',
      bgGradient: 'from-blue-50/50 via-white to-blue-50/10'
    },
    {
      id: 'neuropsychology',
      name: 'Clinical Neuropsychology Clinic',
      description: 'Comprehensive brain-behavior mapping post-stroke or brain injury, memory profiling, and specialized cognitive retraining.',
      iconName: 'Brain',
      badge: 'Cognitive Rehab',
      bgGradient: 'from-indigo-50/50 via-white to-indigo-50/10'
    },
    {
      id: 'biofeedback',
      name: 'Biofeedback & Stress Regulation Suite',
      description: 'Non-invasive state-of-the-art training using HRV, EMG, and skin temperature sensors to master autonomic self-regulation.',
      iconName: 'Gauge',
      badge: 'Autonomic Training',
      bgGradient: 'from-purple-50/50 via-white to-purple-50/10'
    },
    {
      id: 'child-guidance',
      name: 'Child Guidance & Special Assessments',
      description: 'Standardized evaluations for IQ, learning disabilities (dyslexia), ADHD, autism, and school board concessions.',
      iconName: 'Baby',
      badge: 'Pediatric Care',
      bgGradient: 'from-amber-50/50 via-white to-amber-50/10'
    },
    {
      id: 'corporate',
      name: 'Corporate Mental Health Consultation',
      description: 'Diagnostic corporate stress audits, workplace wellness workshops, Employee Assistance Programs, and executive resilience coaching.',
      iconName: 'Briefcase',
      badge: 'Executive Wellness',
      bgGradient: 'from-stone-50/80 via-white to-stone-50/20'
    }
  ];

  const getServiceIdForClinic = (clinicId: string): string => {
    switch (clinicId) {
      case 'psychotherapy': return 'psychotherapy';
      case 'assessments': return 'psychological-assessment';
      case 'neuropsychology': return 'neuropsychological-assessment';
      case 'biofeedback': return 'biofeedback';
      case 'child-guidance': return 'iq-assessment';
      case 'corporate': return 'corporate-wellness';
      default: return 'psychotherapy';
    }
  };

  // Confidential Request Form States
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [clinicCategory, setClinicCategory] = useState('Psychotherapy');
  const [needs, setNeeds] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [emailDelivered, setEmailDelivered] = useState(false);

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
    <div className="font-sans text-brand-charcoal bg-brand-cream/40 selection:bg-brand-teal/10 selection:text-brand-teal">
      
      {/* SECTION 1: Premium Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-cream via-[#F6F6EE] to-white py-20 lg:py-28 px-6 md:px-12 lg:px-24 border-b border-brand-sage/10">
        {/* Subtle high-contrast decorative backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
        <div className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full bg-brand-sage/15 blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute -bottom-20 left-10 w-[350px] h-[350px] rounded-full bg-brand-teal/5 blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
          
          <div className="lg:col-span-7 space-y-10">
            {/* Trust Badging - Styled as an elegant secure stamp */}
            <div className="flex sm:inline-flex items-center gap-2.5 bg-brand-teal/5 border border-brand-teal/15 text-brand-teal px-4 py-2.5 rounded-xl text-xs sm:text-sm md:text-base font-bold tracking-wide uppercase shadow-sm">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-brand-gold shrink-0" />
              <span className="leading-snug">
                CENTRAL INDIA'S PREMIER CLINICAL PSYCHOLOGIST, MENTAL HEALTH AND NEUROPSYCHOLOGY CLINIC
              </span>
            </div>

            {/* Poetic & Elegant Title */}
            <div className="space-y-6">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-brand-charcoal leading-[1.1]">
                Healing Minds. <br />
                <span className="text-brand-gold italic">Restoring Hope.</span> <br />
                <span className="text-brand-teal">Transforming Lives.</span>
              </h1>
              
              {/* Premium Horizontal Tagline Feature Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white border border-brand-sage/15 p-4 rounded-2xl shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03)]">
                <div className="flex gap-3 items-center">
                  <div className="w-9 h-9 bg-brand-teal/5 rounded-xl flex items-center justify-center text-brand-teal shrink-0">
                    <Brain className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-xs uppercase tracking-wider">Clinical Focus</h4>
                    <p className="text-xs text-slate-500 mt-1">Neuro-rehab & Cognitive care</p>
                  </div>
                </div>
                
                <div className="flex gap-3 items-center border-t sm:border-t-0 sm:border-x border-slate-100 sm:px-4 pt-3 sm:pt-0">
                  <div className="w-9 h-9 bg-brand-gold/10 rounded-xl flex items-center justify-center text-brand-gold shrink-0">
                    <Heart className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-xs uppercase tracking-wider">Psychotherapy</h4>
                    <p className="text-xs text-slate-500 mt-1">Evidence-based treatments</p>
                  </div>
                </div>
                
                <div className="flex gap-3 items-center border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
                  <div className="w-9 h-9 bg-brand-teal/5 rounded-xl flex items-center justify-center text-brand-teal shrink-0">
                    <Sparkles className="w-4.5 h-4.5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-xs uppercase tracking-wider">Resilience</h4>
                    <p className="text-xs text-slate-500 mt-1">Sustainable mental health</p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-light">
              Established in 2020, <strong className="text-brand-teal font-medium">The Mind Cushion</strong> integrates state-of-the-art neuropsychological diagnostics, RCI-registered expertise, and compassionate psychotherapy. We offer clinical environments modeled after the world's leading healthcare institutes.
            </p>

            {/* Quick Diagnostic Callouts - Sleek editorial stats */}
            <div className="flex items-center gap-10 border-t border-brand-sage/20 pt-8">
              <div className="space-y-1">
                <span className="font-serif text-4xl sm:text-5xl font-bold text-brand-teal">15+</span>
                <p className="text-xs text-slate-600 font-bold uppercase tracking-wider">Years of Experience</p>
              </div>
              <div className="w-[1px] h-10 bg-brand-sage/30"></div>
              <div className="space-y-1">
                <span className="font-serif text-4xl sm:text-5xl font-bold text-brand-teal">100%</span>
                <p className="text-xs text-slate-600 font-bold uppercase tracking-wider">Confidential Care</p>
              </div>
            </div>

            {/* Premium CTA Button Row */}
            <div className="flex flex-wrap gap-3.5 pt-4">
              <button
                onClick={() => onBookAppointment()}
                className="bg-brand-teal hover:bg-brand-teal/95 active:scale-98 text-white px-6 py-4 rounded-xl text-xs font-bold uppercase tracking-widest shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2 group cursor-pointer border border-brand-teal/10"
              >
                <Calendar className="w-4 h-4 text-brand-gold" />
                Book Appointment
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-brand-gold" />
              </button>
              
              <button
                onClick={() => onLaunchScreening('mood')}
                className="bg-white hover:bg-brand-cream/40 border border-brand-sage text-brand-teal px-6 py-4 rounded-xl text-xs font-bold uppercase tracking-widest shadow-sm hover:shadow transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-brand-gold" />
                Psychological Screening
              </button>

              <a
                href="https://wa.me/917489293243"
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] hover:bg-[#20ba56] text-white px-6 py-4 rounded-xl text-xs font-bold uppercase tracking-widest shadow-sm hover:shadow transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Intake
              </a>
              
              <a
                href="tel:+917489293243"
                className="bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 px-6 py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-rose-500 shrink-0" />
                Emergency Line
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center relative">
            {/* Elegant Double-Border Floating Card Backdrop */}
            <div className="absolute inset-0 bg-brand-gold/10 rounded-[32px] blur-3xl -z-10 animate-pulse"></div>
            
            <div className="border border-brand-gold/15 p-1.5 rounded-[30px] bg-white/40 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.05)] max-w-sm w-full">
              <div className="p-8 bg-white border border-brand-sage/25 rounded-[24px] flex flex-col items-center text-center">
                <TMCLogo size={130} variant="gold" className="mb-6 drop-shadow-sm hover:scale-102 transition-transform duration-500" />
                <h3 className="font-serif text-3xl font-bold text-brand-teal">The Mind Cushion</h3>
                <span className="text-[9px] font-bold uppercase tracking-widest text-brand-gold mt-1.5 border-y border-brand-sage/10 py-1 px-4">
                  EST. 2020 • CLINICAL REGISTRY
                </span>
                
                <p className="text-xs text-slate-500 mt-4 leading-relaxed italic font-light">
                  "Integrating rigorous neurological science with deeply human psychotherapeutic care."
                </p>
                
                <div className="w-12 h-[1px] bg-brand-gold/30 my-6"></div>
                
                <div className="flex items-center gap-2 text-xs font-semibold text-brand-teal">
                  <Shield className="w-4 h-4 text-brand-gold" /> Licensed Clinical Care
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: Welcome & Core Pillars */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Who We Are</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-charcoal">
              Redefining Clinical & Neuropsychological Healthcare
            </h2>
            <div className="w-12 h-[1.5px] bg-brand-gold mx-auto mt-4"></div>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light pt-2">
              We operate at the convergence of neurobiology, behavioral science, and medical ethics, ensuring individuals from toddlers to seniors receive elite-grade cognitive care.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Visual Column */}
            <div className="lg:col-span-5">
              <div className="p-1.5 border border-brand-sage/20 rounded-[24px] bg-brand-cream shadow-md">
                <div className="relative h-[420px] rounded-[18px] overflow-hidden shadow-inner group">
                  <img 
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600" 
                    alt="Standardized Testing Suite"
                    className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/90 via-brand-teal/10 to-transparent flex items-end p-8">
                    <div className="text-white space-y-2">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-brand-gold">TMC BHOPAL</span>
                      <h4 className="font-serif text-2xl font-bold">Standardized Testing Suite</h4>
                      <p className="text-xs text-brand-cream/80 font-light">Equipped with gold-standard diagnostic batteries</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content & Tab Column */}
            <div className="lg:col-span-7 space-y-8">
              {/* Tab Selector - Styled as cohesive directory labels */}
              <div className="flex border-b border-brand-sage/15">
                {(['philosophy', 'vision', 'mission'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActivePhilosophyTab(tab)}
                    className={`py-3 px-6 text-xs font-bold tracking-widest uppercase border-b-2 transition-all duration-300 cursor-pointer ${
                      activePhilosophyTab === tab 
                        ? 'border-brand-teal text-brand-teal font-extrabold' 
                        : 'border-transparent text-slate-400 hover:text-slate-600 font-medium'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab Content with pristine rhythm */}
              <div className="min-h-[220px] animate-in fade-in duration-300 space-y-4">
                {activePhilosophyTab === 'philosophy' && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-3xl font-bold text-brand-teal">Our Clinical Philosophy</h3>
                    <p className="text-slate-600 text-sm leading-relaxed font-light">
                      At <strong className="text-brand-teal font-semibold">The Mind Cushion</strong>, we reject the notion of generic treatment. Every mind has its unique architectural print. Our philosophy is rooted in evidence-based practice: providing interventions that are validated by modern neurological research and clinical trial outcomes.
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed font-light">
                      We treat each patient with profound clinical humility and compassion, prioritizing long-term cognitive restoration over transient symptomatic suppression.
                    </p>
                  </div>
                )}

                {activePhilosophyTab === 'vision' && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-3xl font-bold text-brand-teal">Our Vision</h3>
                    <p className="text-slate-600 text-sm leading-relaxed font-light">
                      To establish The Mind Cushion as India's supreme benchmark for integrative Clinical Psychology and Neuropsychology. We envision a society where scientific, evidence-based mental healthcare is accessible, dignified, and devoid of societal prejudice.
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed font-light">
                      By establishing world-class research associations and training suites, we aim to nourish the next generation of ethical, highly skilled RCI professionals.
                    </p>
                  </div>
                )}

                {activePhilosophyTab === 'mission' && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-3xl font-bold text-brand-teal">Our Mission</h3>
                    <ul className="space-y-3 pt-2">
                      <li className="flex items-start gap-3 text-slate-600 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                        <span className="font-light"><strong className="text-slate-800 font-semibold">Standardized Diagnostics:</strong> Deploy gold-standard IQ, Neuropsychological, and Neurodevelopmental test batteries with extreme precision.</span>
                      </li>
                      <li className="flex items-start gap-3 text-slate-600 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                        <span className="font-light"><strong className="text-slate-800 font-semibold">Integrative Rehabilitation:</strong> Design computer-aided biofeedback and targeted neuro-rehabilitation training to treat somatic distress and cognitive impairment.</span>
                      </li>
                      <li className="flex items-start gap-3 text-slate-600 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                        <span className="font-light"><strong className="text-slate-800 font-semibold">Student & Corporate Wellness:</strong> Construct specialized mental resilience protocols for academic structures and high-burnout corporate ecosystems.</span>
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={() => onNavigate('/about')}
                  className="bg-brand-cream border border-brand-teal hover:bg-brand-teal/5 text-brand-teal px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer"
                >
                  Our Corporate History & Story
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: Meet Our Experts */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-brand-cream to-white border-y border-brand-sage/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">RCI-Registered Specialists</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-charcoal">
              Senior Clinical Psychologists & Consultants
            </h2>
            <div className="w-12 h-[1.5px] bg-brand-gold mx-auto mt-4"></div>
            <p className="text-slate-600 text-sm font-light pt-2">
              Our clinicians holding valid Rehabilitation Council of India licenses manage our state-of-the-art diagnostics and evidence-based clinical programs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {EXPERTS.map((expert) => (
              <div 
                key={expert.id}
                className="bg-white border border-brand-sage/15 rounded-3xl p-8 lg:p-10 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col md:flex-row gap-8 relative overflow-hidden"
              >
                {/* Secure License Watermark Badge */}
                <div className="absolute top-0 right-0 bg-emerald-50 text-emerald-700 text-[9px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-bl-xl border-l border-b border-emerald-100 font-mono">
                  RCI ACTIVE REGISTRY
                </div>

                {/* Profile Image & Contact Column */}
                <div className="md:w-1/3 space-y-4 flex flex-col items-center md:items-start shrink-0">
                  <div className="p-1 border border-brand-sage/20 rounded-2xl bg-brand-cream w-32 h-32 md:w-full md:h-44 shadow-inner">
                    <img 
                      src={expert.image} 
                      alt={expert.name}
                      className="w-full h-full object-cover rounded-xl grayscale-[10%] hover:grayscale-0 transition-all duration-500" 
                    />
                  </div>
                  <div className="text-center md:text-left space-y-1">
                    <span className="text-[10px] font-bold text-brand-teal tracking-widest uppercase block bg-brand-teal/5 px-2.5 py-0.5 rounded-full border border-brand-teal/10 font-mono">
                      {expert.regNo}
                    </span>
                    <p className="text-[11px] text-slate-500 font-bold mt-2 uppercase tracking-wide">{expert.experience}</p>
                  </div>
                </div>

                {/* Profile Body Column */}
                <div className="flex-grow space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-teal">{expert.name}</h3>
                    <p className="text-xs text-brand-gold font-bold uppercase tracking-widest mt-1">{expert.title}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed italic font-light bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                    "{expert.biography.slice(0, 160)}..."
                  </p>

                  {/* Qualifications */}
                  <div className="space-y-1.5">
                    <h4 className="text-[10px] font-bold uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 text-brand-gold" /> Academic Credentials
                    </h4>
                    <ul className="space-y-1 text-xs text-slate-600 pl-5 list-disc">
                      {expert.qualifications.map((q, idx) => (
                        <li key={idx} className="font-light">
                          <strong className="font-semibold text-slate-700">{q.degree}</strong> - {q.institution}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Core Expertise Tags */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-brand-gold" /> Specialities
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {expert.expertise.slice(0, 3).map((exp, idx) => (
                        <span key={idx} className="bg-brand-cream text-brand-teal border border-brand-sage/35 px-2.5 py-1 rounded-full text-[10px] font-bold">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2.5 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => onBookAppointment(expert.id)}
                      className="bg-brand-teal text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-brand-teal/95 active:scale-98 transition-all cursor-pointer"
                    >
                      Book Session
                    </button>
                    <button
                      onClick={() => onNavigate('team', expert.id)}
                      className="border border-brand-sage text-brand-teal hover:border-brand-teal hover:bg-brand-teal hover:text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer flex items-center gap-1 group"
                    >
                      <span>View CV Profile</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Specialty Clinics & Services */}
      <section id="clinical-services" className="py-24 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-brand-cream/30 via-white to-brand-cream/10 border-y border-brand-sage/10">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Section Header */}
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold bg-brand-teal/5 px-3.5 py-1.5 rounded-full border border-brand-teal/10 font-mono">
              Integrative Healthcare Specialty Units
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-charcoal leading-tight">
              Our Specialty Clinics & Programs
            </h2>
            <div className="w-16 h-[2.5px] bg-brand-gold mx-auto mt-4 font-sans"></div>
            <p className="text-slate-600 text-sm md:text-base font-light pt-2 max-w-3xl mx-auto leading-relaxed">
              Modelled after world-class clinical research networks. Below is a brief overview of our specialty clinics. Click on any clinic to view its full detailed clinical modules, therapy protocols, standardized test batteries, and pricing tables on our dedicated services directory.
            </p>
          </div>

          {/* Clean static 6-Clinic Presentation Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CLINICS.map((clinic) => {
              const ClinicIcon = getIconComponent(clinic.iconName);
              const targetServiceId = getServiceIdForClinic(clinic.id);
              
              return (
                <div
                  key={clinic.id}
                  onClick={() => onSelectService(targetServiceId)}
                  className={`group p-8 rounded-[32px] border border-slate-200/60 bg-gradient-to-br ${clinic.bgGradient} hover:border-brand-teal/30 hover:shadow-xl hover:scale-[1.01] transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[220px] cursor-pointer`}
                >
                  {/* Decorative background glow */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-teal/5 rounded-full blur-2xl -mr-6 -mt-6 group-hover:bg-brand-teal/10 transition-all duration-300" />
                  
                  <div className="space-y-4 relative z-10">
                    <div className="flex justify-between items-start">
                      <div className="p-3.5 rounded-2xl bg-brand-teal/5 text-brand-teal group-hover:bg-brand-teal group-hover:text-white border border-brand-teal/10 transition-all duration-300">
                        <ClinicIcon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-teal/5 text-brand-teal border border-brand-teal/10">
                        {clinic.badge}
                      </span>
                    </div>
                    
                    <h3 className="font-serif text-xl font-bold text-brand-charcoal leading-tight group-hover:text-brand-teal transition-colors duration-300">
                      {clinic.name}
                    </h3>
                    
                    <p className="text-sm text-slate-600 leading-relaxed font-light">
                      {clinic.description}
                    </p>
                  </div>
                  
                  <div className="pt-4 border-t border-slate-100/80 flex justify-between items-center text-xs font-bold uppercase tracking-widest font-mono text-brand-teal group-hover:text-brand-gold transition-colors duration-300 mt-6 relative z-10">
                    <span>Explore Programs & Protocols</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Section Footer Call-to-Action */}
          <div className="bg-slate-900 text-white rounded-[36px] p-8 md:p-12 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-lg mt-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(202,160,89,0.05),transparent_50%)]" />
            <div className="absolute -right-24 -bottom-24 w-72 h-72 bg-brand-teal/15 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-3 relative z-10 max-w-2xl text-center md:text-left">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-gold">
                Comprehensive Diagnostic Directory
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-cream">
                Looking for full treatment details & program guides?
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed">
                Our comprehensive Services Index contains exhaustive clinical info about session durations, standardized testing tools, rehabilitation plans, and official medical concessions.
              </p>
            </div>
            
            <button
              onClick={() => onNavigate('services')}
              className="bg-brand-teal hover:bg-brand-teal/95 text-white font-bold py-4 px-8 rounded-2xl text-xs sm:text-sm uppercase tracking-widest transition-all hover:shadow-lg hover:scale-[1.02] shrink-0 cursor-pointer border border-brand-teal/20 relative z-10"
            >
              Browse Full Services Index
            </button>
          </div>
        </div>
      </section>

      {/* PREMIUM DIAGNOSTIC CARE SECTION */}
      <section id="premium-diagnostic-packages" className="py-24 px-6 md:px-12 lg:px-24 bg-slate-950 text-white relative overflow-hidden">
        {/* Subtle geometric grid overlay and ambient glow */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c1c1f_1px,transparent_1px),linear-gradient(to_bottom,#0c1c1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-brand-teal/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[250px] h-[250px] bg-brand-gold/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold bg-white/5 border border-white/10 px-3.5 py-1 rounded-full font-mono">
              Premium Diagnostic Care
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
              Integrated Cognitive & Clinical Packages
            </h2>
            <div className="w-16 h-[2px] bg-brand-gold mx-auto mt-4"></div>
            <p className="text-slate-400 text-sm md:text-base font-light pt-2 max-w-2xl mx-auto leading-relaxed">
              Highly integrated multidimensional diagnostic evaluations combining standardized assessments, clinical interviews, behavioural observations, advanced reporting, and evidence-based treatment recommendations.
            </p>
          </div>

          {/* Premium Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PREMIUM_PACKAGES.map((pkg, idx) => {
              const IconComponent = getIconComponent(pkg.iconName);
              
              // Determine card colors & badges dynamically for luxurious variation
              let cardBg = "bg-slate-900/60";
              let cardBorder = "border-white/10 hover:border-brand-gold/45";
              let iconBg = "bg-white/5 text-brand-gold border-white/10 group-hover:bg-brand-gold group-hover:text-slate-950";
              let shadowStyle = "hover:shadow-[0_10px_30px_-10px_rgba(202,160,89,0.15)]";
              let accentColor = "text-brand-gold";
              let badgeText = "Clinical Standard";
              let hoverGlow = "from-brand-gold/10 to-transparent";

              if (pkg.id === 'mental-health-checkup') {
                cardBg = "bg-gradient-to-br from-slate-900 via-[#0a1c1a] to-slate-950 border-emerald-500/25 hover:border-emerald-400";
                iconBg = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 group-hover:bg-emerald-400 group-hover:text-slate-950 group-hover:border-emerald-400";
                shadowStyle = "hover:shadow-[0_20px_45px_-12px_rgba(16,185,129,0.18)]";
                accentColor = "text-emerald-400";
                badgeText = "Clinical Wellness Screen";
                hoverGlow = "from-emerald-500/15 to-transparent";
              } else if (pkg.id === 'executive-wellness') {
                cardBg = "bg-gradient-to-br from-slate-900 via-[#1c1809] to-slate-950 border-brand-gold/35 hover:border-brand-gold";
                iconBg = "bg-brand-gold/10 text-brand-gold border-brand-gold/20 group-hover:bg-brand-gold group-hover:text-slate-950 group-hover:border-brand-gold";
                shadowStyle = "hover:shadow-[0_20px_45px_-12px_rgba(202,160,89,0.25)]";
                accentColor = "text-brand-gold";
                badgeText = "Neuro-Autonomic Standard";
                hoverGlow = "from-brand-gold/15 to-transparent";
              } else if (pkg.id === 'child-development') {
                cardBg = "bg-gradient-to-br from-slate-900 via-[#101229] to-slate-950 border-indigo-500/25 hover:border-indigo-400";
                iconBg = "bg-indigo-500/10 text-indigo-400 border-indigo-500/20 group-hover:bg-indigo-400 group-hover:text-slate-950 group-hover:border-indigo-400";
                shadowStyle = "hover:shadow-[0_20px_45px_-12px_rgba(99,102,241,0.18)]";
                accentColor = "text-indigo-400";
                badgeText = "Pediatric Cognitive Audit";
                hoverGlow = "from-indigo-500/15 to-transparent";
              }

              return (
                <div 
                  key={pkg.id}
                  id={`package-${pkg.id}`}
                  className={`${cardBg} border ${cardBorder} ${shadowStyle} backdrop-blur-md rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 group relative overflow-hidden`}
                >
                  {/* Hover ambient radial lighting */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${hoverGlow} rounded-full blur-2xl opacity-40 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500 -mr-8 -mt-8 pointer-events-none`} />
                  
                  <div className="space-y-6 relative z-10">
                    {/* Top Row: Icon & Price tag */}
                    <div className="flex justify-between items-center">
                      <div className={`p-3.5 rounded-2xl ${iconBg} transition-all duration-300 border`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block">
                          {badgeText}
                        </span>
                      </div>
                    </div>

                    {/* Package Name and Description */}
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold font-serif text-white tracking-wide group-hover:text-brand-gold transition-colors duration-300">
                        {pkg.name}
                      </h3>
                      <p className="text-sm text-slate-300 font-light leading-relaxed">
                        {pkg.description}
                      </p>
                    </div>

                    {/* Includes Checklist */}
                    <div className="space-y-3 pt-4 border-t border-white/10">
                      <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">
                        Included Protocols
                      </span>
                      <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                        {pkg.includes.map((incl, inclIdx) => (
                          <li key={inclIdx} className="flex items-start gap-2.5">
                            <span className={`${accentColor} shrink-0 mt-0.5 font-bold font-mono`}>✓</span>
                            <span className="font-light text-slate-200 group-hover:text-white transition-colors">
                              {incl}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between relative z-10">
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                      Premium Suite 0{idx + 1}
                    </span>
                    <button
                      onClick={() => onBookAppointment(undefined, pkg.id, true)}
                      className="bg-brand-gold hover:bg-brand-gold/90 text-slate-950 px-6 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-300 cursor-pointer shadow-md hover:shadow-brand-gold/20 hover:scale-[1.02]"
                    >
                      Book Package
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: 7 Pillars of Our Practice */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-white via-brand-cream/15 to-white border-y border-brand-sage/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-teal bg-brand-teal/5 border border-brand-teal/10 px-3.5 py-1.5 rounded-full font-mono">
              Commitment to Excellence
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-charcoal tracking-tight">
              7 Pillars of Our Practice
            </h2>
            <div className="w-16 h-[2px] bg-brand-gold mx-auto mt-4"></div>
            <p className="text-slate-600 text-sm md:text-base font-light pt-2 max-w-2xl mx-auto leading-relaxed">
              We operate at the highest standards of clinical psychology, neuropsychology, and psychiatric research integration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {[
              { title: "Evidence-Based Care", text: "Treatments supported by modern clinical literature and empirical trials.", icon: Shield },
              { title: "RCI Registered Experts", text: "All evaluations signed by licensed, RCI credentialed psychologists.", icon: ShieldCheck },
              { title: "Confidential Care", text: "Highest levels of patient privacy following clinical and RCI ethics.", icon: CheckCircle2 },
              { title: "Personalized Treatment", text: "Highly tailored treatment plans rather than generic checklists.", icon: Sparkles },
              { title: "Scientific Assessments", text: "Gold-standard tests: WAIS-IV, MMPI-3, Halstead-Reitan.", icon: FileText },
              { title: "Research-Driven Practice", text: "Ongoing research collaborations and international journal outputs.", icon: BookOpen },
              { title: "Ethical Mental Healthcare", text: "Honest, transparent billing and standard clinician protocols.", icon: Award }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white border border-brand-sage/20 rounded-[28px] p-7 hover:shadow-[0_20px_40px_-15px_rgba(12,28,31,0.08)] hover:border-brand-teal/35 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Subtle giant watermark number in the card background */}
                  <span className="absolute -bottom-6 -right-2 font-mono text-8xl font-extrabold text-brand-teal/[0.02] select-none pointer-events-none group-hover:text-brand-gold/10 group-hover:scale-105 transition-all duration-500">
                    0{idx + 1}
                  </span>

                  <div className="space-y-5 relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-brand-teal/5 text-brand-teal flex items-center justify-center border border-brand-teal/10 group-hover:bg-brand-teal group-hover:text-white group-hover:border-brand-teal transition-all duration-300 shadow-xs">
                      <Icon className="w-5.5 h-5.5 text-brand-gold group-hover:text-brand-gold transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-serif text-lg font-bold text-brand-teal group-hover:text-brand-gold transition-colors duration-300 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                        {item.text}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-brand-sage/10 flex justify-between items-center relative z-10">
                    <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                      Pillar 0{idx + 1}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold group-hover:scale-150 transition-transform duration-300" />
                  </div>

                  {/* Highlight animated border indicator */}
                  <div className="h-[2px] bg-brand-gold absolute bottom-0 left-0 w-0 group-hover:w-full transition-all duration-500" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: Patient Journey */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream/15 border-b border-brand-sage/10 relative overflow-hidden">
        {/* Decorative background shape */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-teal/5 rounded-full blur-3xl pointer-events-none -mr-48 -mt-48" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-teal bg-brand-teal/5 border border-brand-teal/10 px-3.5 py-1 rounded-full font-mono font-bold">
              Our Clinical Protocol
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-charcoal tracking-tight">
              The 6-Step Clinical Journey
            </h2>
            <div className="w-16 h-[2px] bg-brand-gold mx-auto mt-4"></div>
            <p className="text-slate-600 text-sm md:text-base font-light pt-2 max-w-2xl mx-auto leading-relaxed font-normal">
              We ensure structured progress, absolute safety, and RCI-compliant transparency through our clinical process flow.
            </p>
          </div>

          <div className="relative">
            {/* Elegant connecting line pattern */}
            <div className="absolute top-1/2 left-8 right-8 h-[2px] bg-gradient-to-r from-brand-teal/5 via-brand-teal/20 to-brand-teal/5 -translate-y-1/2 hidden lg:block -z-10" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { step: "01", title: "Book Appointment", desc: "Select a specialist or take our diagnostic screening." },
                { step: "02", title: "Clinical Intake", desc: "Detailed interview exploring lifestyle, stressors, and history." },
                { step: "03", title: "Gold Diagnostics", desc: "Standardized clinical test batteries with extreme precision." },
                { step: "04", title: "Formulation", desc: "Co-creating a therapeutic pathway and diagnostic report." },
                { step: "05", title: "Therapy Suite", desc: "Active psychotherapeutic sessions, biofeedback, and homework." },
                { step: "06", title: "Growth Audit", desc: "Maintenance strategies, relapse checks, and long-term audits." }
              ].map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-white border border-brand-sage/20 hover:border-brand-teal/30 rounded-[32px] p-8 shadow-sm hover:shadow-[0_22px_45px_-12px_rgba(12,28,31,0.06)] hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden group"
                >
                  {/* Giant floating number backdrop */}
                  <span className="absolute -bottom-10 -right-6 font-mono text-[130px] font-extrabold text-brand-teal/[0.02] select-none pointer-events-none group-hover:text-brand-gold/[0.04] group-hover:scale-105 transition-all duration-500">
                    {item.step}
                  </span>

                  <div className="flex items-center justify-between border-b border-brand-sage/10 pb-4 mb-5">
                    <span className="font-mono text-xs font-bold text-brand-gold tracking-widest bg-brand-gold/10 px-3.5 py-1 rounded-full">
                      STAGE {item.step}
                    </span>
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-teal/30 group-hover:bg-brand-gold transition-colors duration-300" />
                  </div>

                  <div className="space-y-2.5 relative z-10">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-charcoal group-hover:text-brand-teal transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>

                  {/* Left slide indicator bar on hover */}
                  <div className="absolute top-0 left-0 w-[3px] h-full bg-brand-teal scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Research & Academics */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-white border-t border-brand-sage/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Research & Training Center</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal">
              Empowering the Next Generation of Psychologists
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed font-light">
              <strong className="text-brand-teal font-medium">The Mind Cushion</strong> is not just a clinic; we are a dedicated training ground. We conduct certified internships, clinical observerships, and neuro-rehabilitation workshops for psychology students across India. Our research actively explores heart rate variability metrics and stroke cognitive therapies.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="border border-brand-sage/15 p-4 rounded-xl bg-brand-cream/50 space-y-1.5 shadow-xs">
                <BookOpen className="w-5 h-5 text-brand-gold" />
                <h4 className="font-semibold text-sm text-brand-teal uppercase tracking-wide">Publications</h4>
                <p className="text-xs text-slate-600 font-light">Regular peer-reviewed indexing in national journals.</p>
              </div>
              <div className="border border-brand-sage/15 p-4 rounded-xl bg-brand-cream/50 space-y-1.5 shadow-xs">
                <Users className="w-5 h-5 text-brand-gold" />
                <h4 className="font-semibold text-sm text-brand-teal uppercase tracking-wide">Internships</h4>
                <p className="text-xs text-slate-600 font-light">Structured hands-on training for post-graduate candidates.</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('/research')}
                className="bg-brand-teal hover:bg-brand-teal/95 active:scale-98 text-white px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
              >
                Explore Training Modules
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-brand-cream/30 border border-brand-sage/20 rounded-2xl p-6 lg:p-8 space-y-6 shadow-sm">
              <h3 className="font-serif text-2xl font-bold text-brand-teal">Recent Research Updates & Publications</h3>
              
              <div className="space-y-4">
                <div className="border-b border-brand-sage/15 pb-4">
                  <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">Book Chapter • 2021</span>
                  <h4 className="font-semibold text-sm text-brand-charcoal mt-1">"Cognitive Deficits and Rehabilitation Modalities post Traumatic Brain Injury"</h4>
                  <p className="text-xs text-slate-600 font-light mt-1">Published in Bhopal Psychiatry Academic Anthology, Vol IV.</p>
                </div>

                <div className="border-b border-brand-sage/15 pb-4">
                  <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">Clinical Trial • 2019</span>
                  <h4 className="font-semibold text-sm text-brand-charcoal mt-1">"Integrating Heart-Rate Variability Biofeedback with Mindfulness for Exam Dread"</h4>
                  <p className="text-xs text-slate-600 font-light mt-1">Presented at National Academy of Psychology (NAOP), Bengaluru.</p>
                </div>

                <div>
                  <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">Workshop • Monthly Series</span>
                  <h4 className="font-semibold text-sm text-brand-charcoal mt-1">"Luria-Nebraska Neuropsychological Scale (LNNS) Standard Administration"</h4>
                  <p className="text-xs text-slate-600 font-light mt-1">Upcoming training batch for clinical psychologists and researchers.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 8: Patient Testimonials */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream/20 border-t border-brand-sage/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Genuine Success Stories</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-charcoal">
              Trusted by Hundreds in Bhopal & Beyond
            </h2>
            <div className="flex justify-center items-center gap-1 text-brand-gold mt-2">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />)}
              <span className="text-xs text-slate-500 font-bold ml-2">4.9/5 Rating (Google Reviews)</span>
            </div>
          </div>

          <div className="max-w-4xl mx-auto bg-white border border-brand-sage/15 rounded-3xl p-8 lg:p-12 shadow-sm relative overflow-hidden">
            <div className="absolute -top-4 -left-2 text-brand-sage/15 pointer-events-none select-none">
              <span className="font-serif text-[180px] leading-none">“</span>
            </div>

            <div className="space-y-8 text-center animate-in fade-in duration-300 min-h-[160px] relative z-10">
              <p className="text-slate-600 text-base sm:text-xl leading-relaxed italic font-light pt-4">
                "{testimonials[activeTestimonialTab].text}"
              </p>
              
              <div className="space-y-1">
                <h4 className="font-serif text-xl font-bold text-brand-teal">{testimonials[activeTestimonialTab].name}</h4>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{testimonials[activeTestimonialTab].role}</p>
              </div>
            </div>

            {/* Testimonial Nav Dots */}
            <div className="flex justify-center gap-2 mt-10">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonialTab(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeTestimonialTab === index ? 'bg-brand-teal w-6' : 'bg-brand-sage/40'
                  }`}
                  title={`Testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: Contact & Appointment */}
      <section id="contact-appointment-section" className="py-24 px-6 md:px-12 lg:px-24 bg-white border-t border-brand-sage/15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Details Column */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-brand-teal/5 text-brand-teal rounded-full border border-brand-teal/10">
                <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-spin-slow" />
                <span className="text-xs font-bold uppercase tracking-wider">Reach Us Directly</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal leading-tight">
                Contact & Clinician Directory
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed font-light">
                We are fully dedicated to providing compassionate, RCI-compliant clinical support. Visit our physical MP Nagar campus, or connect digitally from anywhere.
              </p>
            </div>

            {/* Premium Contact Information Cards */}
            <div className="space-y-4">
              {/* Address Card */}
              <div className="bg-slate-50 border border-slate-100 hover:border-brand-sage/30 rounded-2xl p-5 transition-all duration-300 space-y-4 shadow-xs">
                <div className="flex gap-4">
                  <div className="w-9 h-9 bg-brand-gold/10 text-brand-gold rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Bhopal Campus Address</h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-light">
                      273, Gomti Villa, 4th Floor, Near Sargam Cinema, Zone-II, M P Nagar, Bhopal, Madhya Pradesh, India (PIN: 462016)
                    </p>
                  </div>
                </div>
                <div className="pt-3.5 border-t border-slate-200/60 flex justify-end">
                  <a 
                    href="https://maps.google.com/?q=The+Mind+Cushion+Bhopal" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-teal hover:text-brand-gold uppercase tracking-wider transition-colors"
                  >
                    Get GPS Navigation <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-slate-50 border border-slate-100 hover:border-brand-sage/30 rounded-2xl p-5 transition-all duration-300 space-y-4 shadow-xs">
                <div className="flex gap-4">
                  <div className="w-9 h-9 bg-brand-teal/5 text-brand-teal rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Intake & Office Email</h3>
                    <p className="text-xs font-mono text-brand-teal font-medium">infothemindcushion@gmail.com</p>
                    <p className="text-xs text-slate-500 font-light">Monitored 24/7 by our clinical triage director</p>
                  </div>
                </div>
                <div className="pt-3.5 border-t border-slate-200/60 flex justify-end">
                  <a 
                    href="mailto:infothemindcushion@gmail.com?subject=Clinical Inquiry - The Mind Cushion" 
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-teal hover:text-brand-gold uppercase tracking-wider transition-colors"
                  >
                    Compose Intake Email <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Phone & WhatsApp Card */}
              <div className="bg-slate-50 border border-slate-100 hover:border-brand-sage/30 rounded-2xl p-5 transition-all duration-300 space-y-4 shadow-xs">
                <div className="flex gap-4">
                  <div className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Direct Triage Lines</h3>
                    <div className="text-xs text-slate-700 font-bold space-y-0.5">
                      <p>+91 74892 93243</p>
                      <p>+91 94073 66228</p>
                    </div>
                    <p className="text-xs text-slate-500 font-light mt-1">Hours: 10:00 AM – 8:00 PM (Monday to Saturday)</p>
                  </div>
                </div>
                <div className="pt-3.5 border-t border-slate-200/60 flex justify-end gap-4">
                  <a 
                    href="tel:+917489293243" 
                    className="text-xs font-bold text-brand-teal hover:text-brand-gold uppercase tracking-wider transition-colors"
                  >
                    Call Directly
                  </a>
                  <a 
                    href="https://wa.me/917489293243?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20clinical%20intake%20at%20The%20Mind%20Cushion." 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700 uppercase tracking-wider transition-colors"
                  >
                    WhatsApp Support <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Licensed Clinician Directory list */}
            <div className="pt-8 border-t border-brand-sage/15 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-lg font-bold text-brand-charcoal flex items-center gap-2">
                  <Users className="w-4 h-4 text-brand-gold" /> Clinician Quick-Inquiry
                </h3>
                <span className="text-[9px] bg-emerald-50 text-emerald-700 font-mono font-bold px-2 py-0.5 rounded border border-emerald-200">
                  RCI ACTIVE
                </span>
              </div>
              <p className="text-xs text-slate-500 font-light">
                Directly select a specialist to preload their intake routing instructions:
              </p>

              <div className="space-y-3">
                {/* Dr. Richa card selection */}
                <div className="bg-brand-cream/20 border border-brand-sage/15 hover:border-brand-teal/25 rounded-2xl p-4 transition-all duration-300">
                  <div className="flex gap-3">
                    <img 
                      src="https://themindcushion.in/wp-content/uploads/2023/03/DrRicha-1-e1683646532796.jpeg" 
                      alt="Dr. Richa Priyamvada" 
                      className="w-11 h-11 rounded-lg object-cover shrink-0 border border-brand-sage/20 shadow-xs"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="font-semibold text-slate-800 text-xs truncate">Dr. Richa Priyamvada</h4>
                        <span className="text-[8px] bg-emerald-50 text-emerald-700 font-mono px-1.5 py-0.5 rounded shrink-0">
                          CRR A28396
                        </span>
                      </div>
                      <p className="text-[10px] text-brand-teal font-bold truncate">Founder & Clinical Neuropsychologist</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 mt-3 pt-2">
                    <span className="text-[9px] text-slate-400">15+ Years Exp</span>
                    <button 
                      onClick={() => {
                        setClinicCategory("Neuropsychological Assessment");
                        setNeeds("Requesting consultation with Dr. Richa Priyamvada for advanced diagnostic or rehabilitation needs.");
                        const formElement = document.getElementById("contact-appointment-section");
                        if (formElement) formElement.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-[9px] font-bold text-brand-teal hover:text-brand-gold uppercase tracking-widest flex items-center gap-1 cursor-pointer"
                    >
                      Preload Inquiry <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Miss Soumya card selection */}
                <div className="bg-brand-cream/20 border border-brand-sage/15 hover:border-brand-teal/25 rounded-2xl p-4 transition-all duration-300">
                  <div className="flex gap-3">
                    <img 
                      src="https://themindcushion.in/wp-content/uploads/2023/03/MsSoumya.jpeg" 
                      alt="Miss Soumya Sharma" 
                      className="w-11 h-11 rounded-lg object-cover shrink-0 border border-brand-sage/20 shadow-xs"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="font-semibold text-slate-800 text-xs truncate">Miss Soumya Sharma</h4>
                        <span className="text-[8px] bg-emerald-50 text-emerald-700 font-mono px-1.5 py-0.5 rounded shrink-0">
                          CRR A113226
                        </span>
                      </div>
                      <p className="text-[10px] text-brand-teal font-bold truncate">Consultant Clinical Psychologist</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 mt-3 pt-2">
                    <span className="text-[9px] text-slate-400">1+ Years of Exp</span>
                    <button 
                      onClick={() => {
                        setClinicCategory("Psychotherapy");
                        setNeeds("Requesting psychotherapeutic intake with Miss Soumya Sharma.");
                        const formElement = document.getElementById("contact-appointment-section");
                        if (formElement) formElement.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-[9px] font-bold text-brand-teal hover:text-brand-gold uppercase tracking-widest flex items-center gap-1 cursor-pointer"
                    >
                      Preload Inquiry <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Intake Booking Form Column - Styled like an elegant clinic form sheet */}
          <div className="lg:col-span-7 bg-brand-cream/30 border border-brand-sage/25 rounded-3xl p-6 md:p-8 lg:p-10 space-y-6 shadow-sm">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-teal">Request Call Back & Intake Slot</h3>
              <p className="text-xs text-slate-500 font-light mt-1">Enter your details and our clinical intake coordinator will contact you shortly.</p>
            </div>

            {submitSuccess ? (
              <div className="bg-white border border-brand-sage/20 p-8 rounded-2xl shadow-sm text-center space-y-5 animate-in fade-in duration-500">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-serif text-2xl font-bold text-slate-800">Inquiry Securely Received</h4>
                  <p className="text-slate-600 text-xs leading-relaxed max-w-md mx-auto font-light">
                    Thank you, <strong className="text-brand-teal font-semibold">{patientName}</strong>. Your confidential request for <strong className="text-brand-teal font-semibold">{clinicCategory}</strong> has been logged into our secure EHR database.
                  </p>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto font-light">
                    Our intake coordinator will contact you at <strong className="text-slate-700 font-semibold">{phone}</strong> within 2 hours.
                  </p>
                </div>

                {emailDelivered ? (
                  <div className="bg-emerald-50/50 text-emerald-800 text-xs p-4 rounded-xl border border-emerald-100/70 flex items-start gap-2.5 max-w-md mx-auto text-left">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="font-sans leading-normal font-light">
                      <strong>Email Dispatch Active:</strong> An automated high-priority alert was successfully delivered directly to our clinical office (<span className="font-semibold text-brand-teal">infothemindcushion@gmail.com</span>).
                    </p>
                  </div>
                ) : (
                  <div className="bg-amber-50/40 text-amber-900 text-xs p-4 rounded-xl border border-amber-100/60 space-y-3 max-w-md mx-auto text-left">
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <p className="font-sans leading-normal font-light text-amber-900">
                        <strong>EHR Registered Successfully:</strong> Your inquiry is safely stored. Since secure SMTP credentials are not yet configured, click below to *also* dispatch a copy directly using your email app:
                      </p>
                    </div>
                    <a
                      href={`mailto:infothemindcushion@gmail.com?subject=🚨 [Clinical Intake] New Enquiry: ${encodeURIComponent(patientName)} (${encodeURIComponent(clinicCategory)})&body=${encodeURIComponent(
                        `The Mind Cushion - Clinical Intake Notification\n\nDear Care Team,\n\nA new intake inquiry has been registered:\n\nPatient Name: ${patientName}\nPhone: ${phone}\nEmail: ${email || 'Not provided'}\nClinic Category: ${clinicCategory}\nNeeds: ${needs || 'None specified'}\n\nBest regards,\n${patientName}`
                      )}`}
                      className="inline-flex w-full justify-center items-center gap-2 bg-brand-teal hover:bg-brand-teal/90 text-white font-bold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Mail className="w-4 h-4 text-brand-gold" /> Dispatch Copy Email
                    </a>
                  </div>
                )}

                <div className="bg-brand-teal/5 p-4 rounded-xl border border-brand-teal/10 max-w-md mx-auto text-[11px] text-slate-600 text-left space-y-1.5">
                  <span className="font-bold block text-brand-teal uppercase tracking-wide">Portal Verification Key</span>
                  <p className="font-light">Monitor your intake status live in the patient space using this verification key:</p>
                  <p className="font-mono bg-white px-2 py-1.5 rounded border border-brand-sage/20 text-slate-800 mt-1 break-all text-[10px]">
                    {email.trim() || `${patientName.toLowerCase().replace(/\s+/g, '')}@example.com`}
                  </p>
                </div>
                
                <button
                  onClick={() => {
                    setPatientName('');
                    setPhone('');
                    setEmail('');
                    setClinicCategory('Psychotherapy');
                    setNeeds('');
                    setSubmitSuccess(false);
                    setEmailDelivered(false);
                  }}
                  className="text-xs font-bold text-brand-teal hover:text-brand-teal/80 transition-colors uppercase tracking-widest cursor-pointer mt-2"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => {
                e.preventDefault();
                setIsSubmitting(true);
                
                const finalEmail = email.trim() || `${patientName.toLowerCase().replace(/\s+/g, '')}@example.com`;
                
                // Add live appointment to appointmentsStore
                addAppointment({
                  patientName: patientName,
                  email: finalEmail.toLowerCase(),
                  phone: phone,
                  expertId: 'dr-richa', 
                  date: 'TBD',
                  timeSlot: 'TBD (Intake Call)',
                  type: 'In-Person',
                  symptoms: needs || 'Requested callback via intake form.',
                  clinicCategory: clinicCategory,
                  intakeAnswers: [
                    { question: 'Clinic Category Requested', answer: clinicCategory },
                    { question: 'Brief Description of Needs', answer: needs || 'No additional details provided' }
                  ]
                });

                // Post live enquiry email notification to server
                fetch('/api/enquiry', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json'
                  },
                  body: JSON.stringify({
                    patientName,
                    phone,
                    email: finalEmail,
                    clinicCategory,
                    needs: needs || 'Requested callback via intake form.'
                  })
                })
                .then(res => res.json())
                .then(data => {
                  console.log('[Enquiry Email Dispatch]', data);
                  if (data && data.success && data.delivered) {
                    setEmailDelivered(true);
                  } else {
                    setEmailDelivered(false);
                  }
                })
                .catch(err => {
                  console.error('[Enquiry Email Dispatch Failed]', err);
                  setEmailDelivered(false);
                })
                .finally(() => {
                  setIsSubmitting(false);
                  setSubmitSuccess(true);
                  alert("Your intake inquiry has been received with high confidentiality. Our clinical coordinator will reach you on the registered number within 2 hours.");
                });
              }} className="space-y-4 text-xs text-slate-700">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-600 mb-1">Full Patient Name *</label>
                    <input 
                      type="text" 
                      required 
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="e.g. Anand Sen" 
                      className="w-full p-3 border border-brand-sage/40 rounded-lg bg-white focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal/30" 
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-600 mb-1">Mobile / WhatsApp *</label>
                    <input 
                      type="tel" 
                      required 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210" 
                      className="w-full p-3 border border-brand-sage/40 rounded-lg bg-white focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal/30" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-600 mb-1">Contact Email</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. anand@gmail.com" 
                      className="w-full p-3 border border-brand-sage/40 rounded-lg bg-white focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal/30" 
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-600 mb-1">Clinic Category *</label>
                    <select 
                      value={clinicCategory}
                      onChange={(e) => setClinicCategory(e.target.value)}
                      className="w-full p-3 border border-brand-sage/40 rounded-lg bg-white focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal/30"
                    >
                      {SERVICES_LIST.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-slate-600 mb-1">Brief Description of Needs *</label>
                  <textarea 
                    rows={4} 
                    required
                    value={needs}
                    onChange={(e) => setNeeds(e.target.value)}
                    placeholder="Describe your symptoms, expectations, or referral details (e.g., seeking ADHD assessment for CBSE school board accommodations, anxiety consultation, or neuro-rehab)." 
                    className="w-full p-3 border border-brand-sage/40 rounded-lg bg-white focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal/30" 
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-teal hover:bg-brand-teal/95 active:scale-98 text-white py-3.5 rounded-xl font-bold uppercase tracking-widest shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50 text-xs"
                  >
                    {isSubmitting ? 'Submitting confidential request...' : 'Submit secure request'}
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
};
