import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  SERVICES_LIST, 
  PREMIUM_PACKAGES, 
  getIconComponent,
  ServiceItem,
  PremiumPackage
} from '../servicesData';
import { 
  Search, 
  Clock, 
  Coins, 
  Sparkles, 
  ChevronRight, 
  ChevronDown, 
  ShieldCheck, 
  Check, 
  AlertCircle, 
  HelpCircle, 
  Calendar, 
  Info,
  Phone,
  Building2,
  Lock,
  Compass,
  ArrowRight
} from 'lucide-react';

interface ServicesViewProps {
  onBookAppointment: (expertId?: string, serviceId?: string, isPackage?: boolean) => void;
  selectedServiceId: string | null;
  onLaunchScreening: (type: string) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({ 
  onBookAppointment,
  selectedServiceId,
  onLaunchScreening
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Therapy' | 'Assessments' | 'Neuro'>('All');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);
  
  // FAQs State
  const [expandedFaqIdx, setExpandedFaqIdx] = useState<number | null>(null);

  // References for sticky layout and scroll mapping
  const servicesSectionRef = useRef<HTMLDivElement>(null);

  // Auto-expand and scroll to selected service if provided
  useEffect(() => {
    if (selectedServiceId) {
      // Check if it's a package
      const isPkg = PREMIUM_PACKAGES.some(p => p.id === selectedServiceId);
      if (isPkg) {
        const pkgElement = document.getElementById(`package-${selectedServiceId}`);
        if (pkgElement) {
          pkgElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } else {
        setExpandedServiceId(selectedServiceId);
        // Find category
        const svc = SERVICES_LIST.find(s => s.id === selectedServiceId);
        if (svc) {
          if (['psychotherapy', 'marital-therapy', 'corporate-wellness'].includes(svc.id)) {
            setActiveCategory('Therapy');
          } else if (['psychological-assessment', 'iq-assessment', 'personality-assessment', 'other-assessments'].includes(svc.id)) {
            setActiveCategory('Assessments');
          } else if (['neuropsychological-assessment', 'cognitive-retraining', 'biofeedback'].includes(svc.id)) {
            setActiveCategory('Neuro');
          }
          
          setTimeout(() => {
            const svcElement = document.getElementById(`service-detail-${selectedServiceId}`);
            if (svcElement) {
              svcElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }, 100);
        }
      }
    }
  }, [selectedServiceId]);

  // Filtered Services List
  const filteredServices = useMemo(() => {
    return SERVICES_LIST.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.subServices.some(sub => sub.toLowerCase().includes(searchQuery.toLowerCase()));
      
      if (!matchesSearch) return false;
      if (activeCategory === 'All') return true;
      if (activeCategory === 'Therapy') {
        return ['psychotherapy', 'marital-therapy', 'corporate-wellness'].includes(s.id);
      }
      if (activeCategory === 'Assessments') {
        return ['psychological-assessment', 'iq-assessment', 'personality-assessment', 'other-assessments'].includes(s.id);
      }
      if (activeCategory === 'Neuro') {
        return ['neuropsychological-assessment', 'cognitive-retraining', 'biofeedback'].includes(s.id);
      }
      return true;
    });
  }, [searchQuery, activeCategory]);

  // Filtered Packages
  const filteredPackages = useMemo(() => {
    return PREMIUM_PACKAGES.filter(p => {
      return p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.includes.some(inc => inc.toLowerCase().includes(searchQuery.toLowerCase()));
    });
  }, [searchQuery]);

  const toggleServiceExpand = (id: string) => {
    setExpandedServiceId(prev => prev === id ? null : id);
  };

  const toggleFaqExpand = (idx: number) => {
    setExpandedFaqIdx(prev => prev === idx ? null : idx);
  };

  // Clinical FAQs
  const clinicalFaqs = [
    {
      question: "What is the difference between a Clinical Psychologist, a Neuropsychologist, and a Psychiatrist?",
      answer: "A Clinical Psychologist holds specialized postgraduate or doctoral training in clinical psychology (such as an M.Phil or Ph.D.) and is registered with the Rehabilitation Council of India (RCI) to provide psychotherapy and psychological diagnostic evaluations. A Neuropsychologist is a clinical psychologist with advanced specialized training in mapping brain-behavior relationships and establishing neuro-cognitive rehabilitation protocols. A Psychiatrist is a medical doctor (MD) who prescribes pharmacological medications. TMC specializes in non-pharmacological treatments—including psychotherapy, neuropsychological care, and physiological biofeedback."
    },
    {
      question: "Are evaluations and reports issued by TMC certified and legally valid?",
      answer: "Yes. All diagnostic, intellectual (IQ), neuropsychological, and personality assessments are conducted, analyzed, and signed by licensed, RCI-registered Clinical Psychologists. These reports adhere strictly to international diagnostic manuals (DSM-5 and ICD-11) and are recognized and accepted by premium medical institutions, educational boards, and corporate structures across India and abroad."
    },
    {
      question: "How should a patient prepare for a multi-hour diagnostic assessment?",
      answer: "Since comprehensive assessments (such as psychological or neuropsychological evaluations) can span 3 to 4 hours, it is vital that the patient is well-rested and has had a full meal. If the patient uses eyeglasses, reading lenses, or hearing aids, please bring them. Carry all past clinical files, prescription histories, or neuroimaging reports (MRI/CT scans) to help our clinicians construct a robust formulation."
    },
    {
      question: "How does the refund policy operate for IQ assessments?",
      answer: "For IQ assessments, we collect an initial deposit of ₹3,000. In line with strict billing ethics, if our RCI-licensed clinician conducts the initial interview and determines that a lighter standard screen is medically sufficient—reducing clinical hours—any excess payment will be refunded immediately back to your original source of payment (for online bookings) or refunded in cash on the same day."
    },
    {
      question: "Can I transition from Online Therapy to In-Person Therapy?",
      answer: "Absolutely. We encourage flexible clinical paths. If you initially schedule online video therapy sessions, you can easily shift to face-to-face sessions at our physical MP Nagar campus in Bhopal, or vice versa. Simply notify our care triage desk or request the update directly in the Patient Portal."
    }
  ];

  return (
    <div className="bg-brand-cream/15 min-h-screen">
      {/* 1. HERO HEADER SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-r from-brand-teal to-teal-950 text-white py-24 px-6 md:px-12 lg:px-24 border-b border-brand-gold/20">
        {/* Abstract vector backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(202,160,89,0.1),transparent_50%)]" />
        <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs text-brand-gold font-mono font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5 animate-spin-slow" /> Clinical Taxonomy
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
              Clinical & <br />
              <span className="text-brand-gold">Neuropsychological</span> Services
            </h1>
            <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed max-w-2xl">
              An elite, integrated framework matching Mayo Clinic and Cleveland Clinic standards. All diagnostics, cognitive retraining protocols, and psychotherapeutic treatments are governed under strict Rehabilitation Council of India (RCI) guidelines.
            </p>
          </div>
          
          {/* Quick Stats Panel */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 w-full md:w-80 shrink-0 space-y-4">
            <h4 className="text-brand-gold uppercase tracking-widest text-[9px] font-bold font-mono">TMC Care Benchmarks</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-xs text-slate-300 font-light">RCI Registered Clinicians</span>
                <span className="text-xs font-bold font-mono text-emerald-400">100% Certified</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-xs text-slate-300 font-light">Intake Diagnostics Duration</span>
                <span className="text-xs font-bold font-mono">3-4 Hours</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-xs text-slate-300 font-light">Fully Secure Records</span>
                <span className="text-xs font-bold font-mono text-emerald-400">AES-256</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-light">Clinical Support Mode</span>
                <span className="text-xs font-bold font-mono">Hybrid Triage</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STICKY SERVICE CONTROLLERS */}
      <div className="sticky top-[67px] z-30 bg-white border-b border-slate-200/80 shadow-xs backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-4 items-center justify-between py-3">
          {/* Service Quick Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
            {[
              { id: 'All', label: 'All Protocols' },
              { id: 'Therapy', label: 'Psychotherapy' },
              { id: 'Assessments', label: 'Psychological Assessments' },
              { id: 'Neuro', label: 'Neuropsychology & Biofeedback' }
            ].map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id as any)}
                  className={`px-4 py-2 rounded-xl text-[10px] md:text-[11px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? 'bg-brand-teal text-white shadow-sm' 
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-500 border border-slate-200/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by symptom, test, or specialty..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs focus:bg-white focus:outline-brand-teal focus:border-brand-teal transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-teal text-[10px] font-bold"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16" ref={servicesSectionRef}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* 3. DETAILED LISTINGS - 10 SERVICES (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="border-b border-slate-200 pb-4 mb-6">
              <h2 className="font-serif text-2xl font-bold text-slate-800">Clinical Specialties & Intakes</h2>
              <p className="text-slate-500 text-xs font-light">Explore specific services, test batteries, pricing structures, and booking parameters.</p>
            </div>

            <div className="space-y-4">
              {filteredServices.map((service) => {
                const isExpanded = expandedServiceId === service.id;
                const IconComponent = getIconComponent(service.iconName);
                const isCorporate = service.id === 'corporate-wellness';
                const isIQ = service.id === 'iq-assessment';
                
                return (
                  <div 
                    key={service.id}
                    id={`service-detail-${service.id}`}
                    className={`bg-white rounded-3xl border transition-all duration-300 overflow-hidden ${
                      isExpanded 
                        ? 'border-brand-teal shadow-lg ring-1 ring-brand-teal/10' 
                        : 'border-brand-sage/15 hover:border-brand-teal/25 shadow-xs'
                    }`}
                  >
                    {/* Collapsible Trigger Card Header */}
                    <div 
                      onClick={() => toggleServiceExpand(service.id)}
                      className="p-6 flex justify-between items-center gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors select-none"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className={`p-3 rounded-2xl border transition-colors duration-300 shrink-0 ${
                          isExpanded ? 'bg-brand-teal text-white border-brand-teal' : 'bg-brand-teal/5 text-brand-teal border-brand-teal/10'
                        }`}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-serif text-lg font-bold text-brand-charcoal truncate leading-snug">
                            {service.name}
                          </h3>
                          <div className="flex items-center gap-2 mt-1 font-mono text-[10px] text-slate-400">
                            <Clock className="w-3 h-3 text-brand-gold" />
                            <span>{service.duration}</span>
                            <span>•</span>
                            <span>{service.modes.join(' / ')}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="bg-brand-gold/10 text-brand-teal font-mono text-[10px] font-extrabold px-2.5 py-1 rounded-full border border-brand-gold/25">
                          {service.priceFormatted}
                        </span>
                        {isExpanded ? (
                          <ChevronDown className="w-5 h-5 text-slate-500 rotate-180 transition-transform duration-300" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-slate-400 hover:text-brand-teal transition-transform duration-300" />
                        )}
                      </div>
                    </div>

                    {/* Collapsible Body Content */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="border-t border-slate-100 bg-slate-50/20"
                        >
                          <div className="p-6 space-y-6">
                            {/* Service Overview Description */}
                            <div className="space-y-2">
                              <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider font-mono block">Clinical Overview</span>
                              <p className="text-xs text-slate-600 leading-relaxed font-light">
                                {service.description}
                              </p>
                            </div>

                            {/* Important refund/payment notice (especially for IQ assessment) */}
                            {service.importantNotice && (
                              <div className="bg-brand-gold/5 border border-brand-gold/20 p-4 rounded-2xl space-y-2">
                                <div className="flex items-center gap-2">
                                  <AlertCircle className="w-4.5 h-4.5 text-brand-teal" />
                                  <strong className="text-brand-teal uppercase font-mono tracking-wider text-[9px]">Billing Transparency Guarantee</strong>
                                </div>
                                <p className="text-[11px] text-slate-600 leading-normal">
                                  {service.importantNotice}
                                </p>
                              </div>
                            )}

                            {/* Sub Services Bullet List */}
                            <div className="space-y-3">
                              <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider font-mono block">Clinical Sub-services & Modules Included</span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {service.subServices.map((sub, idx) => (
                                  <div key={idx} className="flex items-start gap-2.5 bg-white border border-slate-100 p-2.5 rounded-xl text-xs text-slate-700 shadow-2xs">
                                    <ShieldCheck className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                                    <span className="font-light">{sub}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Interactive Active Actions Panel */}
                            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
                              <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                                <Lock className="w-3.5 h-3.5 text-emerald-500" />
                                <span>RCI Compliant Intake & Secure Booking</span>
                              </div>

                              <div className="flex gap-3 w-full sm:w-auto">
                                {isCorporate ? (
                                  <button
                                    onClick={() => onBookAppointment(undefined, service.id)}
                                    className="bg-brand-charcoal hover:bg-slate-800 text-white w-full sm:w-auto py-2.5 px-6 rounded-xl text-[10px] font-extrabold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                                  >
                                    Request Proposal
                                  </button>
                                ) : (
                                  <>
                                    {service.modes.includes('Online') && (
                                      <button
                                        onClick={() => onBookAppointment(undefined, service.id)}
                                        className="bg-white hover:bg-slate-50 text-brand-teal border border-brand-teal/30 w-full sm:w-auto py-2.5 px-5 rounded-xl text-[10px] font-extrabold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5"
                                      >
                                        Book Online
                                      </button>
                                    )}
                                    <button
                                      onClick={() => onBookAppointment(undefined, service.id)}
                                      className="bg-brand-teal hover:bg-brand-teal/95 text-white w-full sm:w-auto py-2.5 px-6 rounded-xl text-[10px] font-extrabold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md"
                                    >
                                      Book In-Person
                                    </button>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {filteredServices.length === 0 && (
                <div className="text-center py-12 bg-white border border-dashed border-slate-200 rounded-3xl">
                  <p className="text-slate-500 text-xs">No clinical specialties match your filtering parameters.</p>
                  <button 
                    onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                    className="mt-2 text-xs text-brand-teal font-bold hover:underline"
                  >
                    Reset all searches
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 4. SIDEBAR - 5 PACKAGES & INFO CARDS (4 cols) */}
          <div className="lg:col-span-4 space-y-8">
            {/* Integrated Clinical Packages Section */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 border border-white/10 shadow-lg space-y-6">
              <div>
                <span className="text-[9px] uppercase font-bold text-brand-gold tracking-widest font-mono">Premium Diagnostic Suite</span>
                <h3 className="font-serif text-xl font-bold mt-1 text-white">Clinical Packages</h3>
                <p className="text-slate-400 text-[11px] font-light mt-2 leading-relaxed">
                  Combining multiple diagnostic protocols, clinician intake logs, and structured evaluations for deep profiling.
                </p>
              </div>

              <div className="space-y-4">
                {filteredPackages.map((pkg) => {
                  const IconComp = getIconComponent(pkg.iconName);
                  return (
                    <div 
                      key={pkg.id}
                      id={`package-${pkg.id}`}
                      className="bg-white/5 border border-white/5 hover:border-brand-gold/30 rounded-2xl p-4 transition-all duration-300 space-y-4 group"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 bg-white/5 rounded-xl border border-white/10 text-brand-gold group-hover:bg-brand-gold group-hover:text-slate-950 transition-colors">
                            <IconComp className="w-4 h-4" />
                          </div>
                          <h4 className="text-xs font-bold leading-snug text-white group-hover:text-brand-gold transition-colors">{pkg.name}</h4>
                        </div>
                        <span className="text-[11px] font-bold text-brand-gold font-mono shrink-0">{pkg.priceFormatted}</span>
                      </div>

                      <ul className="text-[10px] text-slate-400 space-y-1.5 pl-1.5">
                        {pkg.includes.slice(0, 3).map((inc, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-brand-gold shrink-0 mt-0.5">•</span>
                            <span className="font-light">{inc}</span>
                          </li>
                        ))}
                        {pkg.includes.length > 3 && (
                          <li className="text-[9px] text-brand-gold italic pl-2.5">+ {pkg.includes.length - 3} more items</li>
                        )}
                      </ul>

                      <button
                        onClick={() => onBookAppointment(undefined, pkg.id, true)}
                        className="bg-brand-gold hover:bg-brand-gold/95 text-slate-950 text-[10px] font-bold uppercase tracking-wider w-full py-2 rounded-lg transition-all duration-200 cursor-pointer flex items-center justify-center gap-1"
                      >
                        Book Package <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Scientific Compliance Alert Box */}
            <div className="bg-brand-teal/5 border border-brand-teal/15 rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-brand-teal">
                <ShieldCheck className="w-5 h-5 text-brand-gold" />
                <h4 className="font-serif text-base font-bold text-brand-teal">RCI & Ethical Compliance</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-light">
                The Mind Cushion is central India's premium clinical facility registered with national healthcare registries. We strictly prohibit non-evidence-based mock diagnostics or untrained screening services. All diagnostic tools comply with standardized Pearson clinical standards.
              </p>
              <div className="flex items-center gap-1.5 text-[10px] text-brand-gold font-bold uppercase tracking-wider font-mono">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping shrink-0" />
                <span>Standardized Clinical Framework</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. ACCORDION FAQ SECTION */}
      <section className="bg-white border-t border-slate-100 py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold bg-brand-teal/5 px-3 py-1 rounded-full border border-brand-teal/10">
              Diagnostic & Therapy FAQ
            </span>
            <h2 className="font-serif text-3xl font-bold text-brand-charcoal">Frequently Asked Questions</h2>
            <div className="w-12 h-[1.5px] bg-brand-gold mx-auto mt-2"></div>
          </div>

          <div className="space-y-4">
            {clinicalFaqs.map((faq, idx) => {
              const isFaqExpanded = expandedFaqIdx === idx;
              return (
                <div 
                  key={idx}
                  className="border border-slate-150 rounded-2xl overflow-hidden transition-all duration-300 bg-slate-50/20"
                >
                  <div
                    onClick={() => toggleFaqExpand(idx)}
                    className="p-5 flex justify-between items-center gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors select-none"
                  >
                    <div className="flex items-center gap-3">
                      <HelpCircle className="w-4.5 h-4.5 text-brand-teal shrink-0" />
                      <h4 className="text-xs font-bold text-slate-800 font-sans tracking-wide">{faq.question}</h4>
                    </div>
                    {isFaqExpanded ? (
                      <ChevronDown className="w-4 h-4 text-brand-teal rotate-180 transition-transform duration-300 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300" />
                    )}
                  </div>

                  <AnimatePresence initial={false}>
                    {isFaqExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="bg-white border-t border-slate-100"
                      >
                        <p className="p-5 text-xs text-slate-600 leading-relaxed font-light">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
