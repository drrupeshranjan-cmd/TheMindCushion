import React, { useState, useEffect } from 'react';
import { 
  Phone, Mail, MapPin, Calendar, Clock, AlertTriangle, Menu, X, 
  ChevronRight, BrainCircuit, HeartPulse, ShieldCheck, Heart, Sparkles,
  ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, Activity, Award, Info, User
} from 'lucide-react';

import { addAppointment, getAvailableDates, getAvailableTimeSlots, AvailableDate, AvailableTimeSlot } from './lib/appointmentsStore';

// Core Views
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { TeamView } from './components/TeamView';
import { ServicesView } from './components/ServicesView';
import { AssessmentsView } from './components/AssessmentsView';
import { ResearchView } from './components/ResearchView';
import { BlogsView } from './components/BlogsView';
import { PatientPortal } from './components/PatientPortal';
import { DoctorPortal } from './components/DoctorPortal';
import { AdminPanel } from './components/AdminPanel';

// Core Components
import { TMCLogo } from './components/TMCLogo';
import { AIChatbot } from './components/AIChatbot';

const INTAKE_QUESTIONS: Record<string, { question: string; options: string[] }[]> = {
  'Neuropsychology & Stroke Rehab': [
    {
      question: 'Recent history of stroke, head injury, or neurosurgery?',
      options: ['Yes, within past month', 'Yes, within past year', 'No history']
    },
    {
      question: 'Primary neuro-cognitive symptom(s) observed:',
      options: ['Severe memory lapses', 'Speech or language difficulty', 'Motor/coordination loss', 'Inability to sustain focus']
    },
    {
      question: 'Is physical or neurological rehabilitation ongoing?',
      options: ['Yes, active rehab', 'No rehab currently', 'Not applicable']
    }
  ],
  'Child Guidance & Dyslexia Clinic': [
    {
      question: "Child's current age group:",
      options: ['3-6 years (Preschool)', '7-12 years (Primary)', '13-17 years (Adolescent)']
    },
    {
      question: 'Primary educational or developmental concern:',
      options: ['Reading & spelling struggles', 'Behavioral outbursts', 'Attention issues in school', 'Incomplete milestones']
    },
    {
      question: 'Has their school recommended professional evaluation?',
      options: ['Yes, strongly recommended', 'No recommendation', 'Unsure']
    }
  ],
  'ADHD & Autism Specialist Suite': [
    {
      question: 'Primary behavioral patterns noticed:',
      options: ['Hyperactivity & fidgeting', 'Extreme focus drift', 'Social cue or speech lag', 'Sensory overstimulation']
    },
    {
      question: 'At what stage were these traits first visible?',
      options: ['Early childhood (1-4 yrs)', 'School starting age (5-8 yrs)', 'Adolescence or adulthood']
    },
    {
      question: 'Family history of neurodevelopmental conditions?',
      options: ['Yes, documented', 'No history', 'Unknown']
    }
  ],
  'Cognitive Psychotherapy & ERP Suite': [
    {
      question: 'Nature of intrusive, repeating thoughts:',
      options: ['Contamination or safety fears', 'Extreme symmetry & order', 'Unwanted aggressive/moral loops', 'Constant catastrophic anxiety']
    },
    {
      question: 'Hours spent daily on ritual behaviors (checking, washing, counting):',
      options: ['Less than 1 hour', '1 to 3 hours', 'More than 3 hours daily']
    },
    {
      question: 'Degree of functional disruption to daily life:',
      options: ['Mild (can ignore)', 'Moderate (some strain)', 'Severe (debilitating)']
    }
  ],
  'General Mental Health & Stress': [
    {
      question: 'Main clinical concern:',
      options: ['Severe insomnia / sleep debt', 'Panic attacks & hyperventilation', 'Mood instability', 'Chronic burnout or exhaustion']
    },
    {
      question: 'Duration of active symptoms:',
      options: ['A few weeks', '1 to 6 months', 'Over a year']
    },
    {
      question: 'Have you received clinical counseling or therapy before?',
      options: ['Yes, previously', 'No, first time']
    }
  ]
};

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<string | null>(null);
  const [selectedExpertId, setSelectedExpertId] = useState<string | null>(null);

  // Appointment Modal State
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingClinicCategory, setBookingClinicCategory] = useState('Neuropsychology & Stroke Rehab');
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingExpert, setBookingExpert] = useState('dr-richa');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingType, setBookingType] = useState('In-Person');
  const [bookingSymptoms, setBookingSymptoms] = useState('');
  const [bookingIntakeAnswers, setBookingIntakeAnswers] = useState<Record<string, string>>({});
  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);

  // Dynamically configured schedules in the control of doctor and admin
  const [availableDatesList, setAvailableDatesList] = useState<AvailableDate[]>([]);
  const [availableTimeSlotsList, setAvailableTimeSlotsList] = useState<AvailableTimeSlot[]>([]);

  useEffect(() => {
    const loadSchedule = () => {
      const dates = getAvailableDates();
      const slots = getAvailableTimeSlots();
      setAvailableDatesList(dates);
      setAvailableTimeSlotsList(slots);

      const activeDates = dates.filter(d => d.active);
      const activeSlots = slots.filter(s => s.active);

      if (activeDates.length > 0) {
        setBookingDate(current => {
          if (!current || !activeDates.some(d => d.date === current)) {
            return activeDates[0].date;
          }
          return current;
        });
      }

      if (activeSlots.length > 0) {
        setBookingTime(current => {
          if (!current || !activeSlots.some(s => s.time === current)) {
            return activeSlots[0].time;
          }
          return current;
        });
      }
    };

    loadSchedule();
    window.addEventListener('tmc_appointments_updated', loadSchedule);
    return () => {
      window.removeEventListener('tmc_appointments_updated', loadSchedule);
    };
  }, []);

  // Notification Banner State
  const [isNotificationVisible, setIsNotificationVisible] = useState(true);

  // Scroll to top on navigation change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  // Navigate & select specific view, handling paths like '/about' or '/team' and selectedExpertId
  const handleNavigate = (view: string, expertId?: string) => {
    const cleaned = view.startsWith('/') ? view.slice(1) : view;
    if (cleaned === 'team' && expertId) {
      setSelectedExpertId(expertId);
    } else {
      setSelectedExpertId(null);
    }
    setCurrentView(cleaned);
  };

  // Navigate & select specific service
  const handleSelectServiceFromHome = (serviceId: string) => {
    setSelectedServiceCategory(serviceId);
    setCurrentView('services');
  };

  const handleLaunchScreeningFromHome = (screenerType: string) => {
    setCurrentView('patient');
  };

  const handleOpenBookingWithExpert = (expertId?: string) => {
    if (expertId) {
      setBookingExpert(expertId);
    }
    setBookingStep(1);
    setBookingIntakeAnswers({});
    setIsBookingModalOpen(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingEmail.trim() || !bookingPhone.trim()) {
      alert("Please fill out all required patient contact fields in Step 3.");
      setBookingStep(3);
      return;
    }

    setIsBookingSubmitting(true);
    
    setTimeout(() => {
      // Map Answers
      const intakeAnswersList = Object.entries(bookingIntakeAnswers).map(([question, answer]) => ({
        question,
        answer: String(answer)
      }));

      // Add to store
      const added = addAppointment({
        patientName: bookingName,
        email: bookingEmail.trim().toLowerCase(),
        phone: bookingPhone,
        expertId: bookingExpert,
        date: bookingDate,
        timeSlot: bookingTime,
        type: bookingType as 'In-Person' | 'Video Consultation',
        symptoms: bookingSymptoms || undefined,
        clinicCategory: bookingClinicCategory,
        intakeAnswers: intakeAnswersList
      });

      setIsBookingSubmitting(false);
      setIsBookingModalOpen(false);
      
      alert(`Thank you, ${bookingName}! Your clinical consultation slot with the RCI Clinical Psychologist has been tentatively scheduled.\n\nVerify and track your booking queue in the TMC Patient Portal using the email: ${bookingEmail}`);
      
      // Reset
      setBookingName('');
      setBookingEmail('');
      setBookingPhone('');
      setBookingSymptoms('');
      setBookingStep(1);
      setBookingClinicCategory('Neuropsychology & Stroke Rehab');
      setBookingIntakeAnswers({});
      
      // Navigate to patient portal so they see it!
      setCurrentView('patient');
    }, 1500);
  };

  const nextStep = () => {
    if (bookingStep === 1) {
      setBookingStep(2);
    } else if (bookingStep === 2) {
      setBookingStep(3);
    } else if (bookingStep === 3) {
      if (!bookingName.trim() || !bookingEmail.trim() || !bookingPhone.trim()) {
        alert("Please fill in Name, Email, and Phone number.");
        return;
      }
      setBookingStep(4);
    } else if (bookingStep === 4) {
      setBookingStep(5);
    }
  };

  const prevStep = () => {
    if (bookingStep > 1) {
      setBookingStep(bookingStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream/25 text-brand-charcoal selection:bg-brand-teal selection:text-white flex flex-col justify-between">
      
      {/* 1. Emergency Notification Banner */}
      {isNotificationVisible && (
        <div className="bg-rose-900 text-white text-xs px-6 py-2.5 flex justify-between items-center gap-4 border-b border-rose-950 font-sans">
          <div className="flex items-center gap-2 flex-1 justify-center">
            <AlertTriangle className="w-4 h-4 text-brand-gold animate-pulse shrink-0" />
            <span className="leading-snug">
              <strong>Emergency Clinical Advisory:</strong> If you or a loved one are experiencing acute suicidal thoughts, self-harm impulses, or active psychosis, call <strong>14416 (Tele-MANAS, Govt. of India)</strong> or AASRA at <strong>+91 9820466726</strong>. TMC is a non-pharmacological outpatient clinic and does not host 24/7 psychiatric emergency beds.
            </span>
          </div>
          <button 
            onClick={() => setIsNotificationVisible(false)}
            className="text-white hover:text-brand-gold font-bold p-1 shrink-0 cursor-pointer"
            title="Dismiss advisory"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 2. Top-bar Utility Info Panel */}
      <div className="bg-brand-teal text-white border-b border-brand-teal/80 px-6 md:px-12 py-2 flex flex-col sm:flex-row justify-between items-center text-[11px] gap-2 font-mono">
        <div className="flex flex-wrap gap-4 items-center justify-center sm:justify-start">
          <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-brand-gold" /> +91 74892 93243 / +91 94073 66228</span>
          <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-brand-gold" /> info.tmcbhopal@gmail.com</span>
          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-brand-gold" /> Zone-II, M P Nagar, Bhopal</span>
        </div>
        <div className="flex gap-4 items-center">
          <span className="text-[10px] uppercase font-bold text-brand-gold">RCI Registered Clinic • Estd. 2020</span>
          <button 
            onClick={() => setCurrentView('admin')}
            className="text-brand-sage hover:text-white transition-colors cursor-pointer text-[10px] uppercase font-bold border border-brand-sage/30 px-2 py-0.5 rounded"
          >
            Admin Panel
          </button>
        </div>
      </div>

      {/* 3. Main Premium Header & Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-brand-sage/25 px-6 md:px-12 py-4 flex justify-between items-center shadow-sm">
        <div 
          onClick={() => { setCurrentView('home'); setSelectedServiceCategory(null); }}
          className="cursor-pointer"
        >
          <TMCLogo />
        </div>

        {/* Desktop Navigation Menus (9 items/destinations) */}
        <nav className="hidden lg:flex items-center gap-6 text-[11px] font-bold uppercase tracking-widest text-slate-600">
          {[
            { id: 'home', label: 'Home' },
            { id: 'about', label: 'TMC Story' },
            { id: 'team', label: 'Our Team' },
            { id: 'services', label: 'Clinics' },
            { id: 'assessments', label: 'Assessments' },
            { id: 'research', label: 'Training' },
            { id: 'blogs', label: 'Library' },
            { id: 'patient', label: 'Patient Portal' },
            { id: 'doctor', label: 'Faculty Space' }
          ].map((menu) => (
            <button
              key={menu.id}
              onClick={() => {
                setCurrentView(menu.id);
                if (menu.id !== 'services') setSelectedServiceCategory(null);
              }}
              className={`hover:text-brand-teal transition-colors pb-1 cursor-pointer relative ${
                currentView === menu.id ? 'text-brand-teal font-extrabold border-b-2 border-brand-gold' : ''
              }`}
            >
              {menu.label}
            </button>
          ))}
        </nav>

        {/* CTA Button & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsBookingModalOpen(true)}
            className="hidden sm:flex bg-brand-teal hover:bg-brand-teal/95 text-white py-2 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm items-center gap-1.5 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-brand-gold" /> Book Appointment
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-brand-teal hover:bg-brand-cream rounded-lg cursor-pointer"
            title="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* 4. Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-brand-sage/30 p-6 space-y-4 shadow-md font-sans">
          <div className="flex flex-col gap-3.5 text-xs font-bold uppercase tracking-widest text-slate-600">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'TMC Story' },
              { id: 'team', label: 'Our Team' },
              { id: 'services', label: 'Clinics' },
              { id: 'assessments', label: 'Assessments' },
              { id: 'research', label: 'Training' },
              { id: 'blogs', label: 'Library' },
              { id: 'patient', label: 'Patient Portal' },
              { id: 'doctor', label: 'Faculty Space' }
            ].map((menu) => (
              <button
                key={menu.id}
                onClick={() => {
                  setCurrentView(menu.id);
                  setIsMobileMenuOpen(false);
                  if (menu.id !== 'services') setSelectedServiceCategory(null);
                }}
                className={`text-left hover:text-brand-teal transition-colors ${
                  currentView === menu.id ? 'text-brand-teal pl-2 border-l-2 border-brand-gold' : ''
                }`}
              >
                {menu.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => { setIsBookingModalOpen(true); setIsMobileMenuOpen(false); }}
            className="w-full bg-brand-teal text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-center block"
          >
            Book Appointment
          </button>
        </div>
      )}

      {/* 5. Dynamic Screen Router Container */}
      <main className="flex-grow">
        {currentView === 'home' && (
          <HomeView 
            onNavigate={handleNavigate}
            onBookAppointment={handleOpenBookingWithExpert}
            onSelectService={handleSelectServiceFromHome}
            onLaunchScreening={handleLaunchScreeningFromHome}
          />
        )}
        {currentView === 'about' && <AboutView />}
        {currentView === 'team' && (
          <TeamView 
            onBookAppointment={handleOpenBookingWithExpert} 
            selectedExpertId={selectedExpertId}
          />
        )}
        {currentView === 'services' && (
          <ServicesView 
            selectedServiceId={selectedServiceCategory}
            onBookAppointment={handleOpenBookingWithExpert}
          />
        )}
        {currentView === 'assessments' && (
          <AssessmentsView 
            onBookAppointment={handleOpenBookingWithExpert}
            onLaunchScreening={handleLaunchScreeningFromHome}
          />
        )}
        {currentView === 'research' && <ResearchView />}
        {currentView === 'blogs' && <BlogsView />}
        {currentView === 'patient' && (
          <PatientPortal onBookAppointment={handleOpenBookingWithExpert} />
        )}
        {currentView === 'doctor' && <DoctorPortal />}
        {currentView === 'admin' && <AdminPanel />}
      </main>

      {/* 6. Active AI Chatbot floating assistant widget */}
      <AIChatbot />

      {/* 7. Comprehensive Premium Footer */}
      <footer className="bg-slate-900 text-white border-t border-brand-gold/20 pt-16 pb-8 px-6 md:px-12 lg:px-24 font-sans">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 max-w-7xl mx-auto pb-12 border-b border-white/10">
          
          {/* Logo, tagline & description */}
          <div className="md:col-span-4 space-y-4">
            <TMCLogo darkBg={true} />
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              An elite Neuropsychology & Clinical Psychology clinic dedicated to evidence-based assessment, child-guidance diagnostics, and certified stroke neurorehabilitation solutions. Inspired by global healthcare institutions.
            </p>
            <div className="flex gap-4 text-brand-gold text-xs font-semibold">
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-brand-teal" /> HIPAA Secured</span>
              <span className="flex items-center gap-1"><Heart className="w-4 h-4 text-rose-500" /> RCI Compliant</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4 text-xs">
            <h4 className="font-serif-title text-base font-bold text-brand-gold">TMC Speciality Clinics</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => handleSelectServiceFromHome('child-guidance-clinic')} className="hover:text-brand-gold transition-colors text-left">Child Guidance & Dyslexia Clinic</button></li>
              <li><button onClick={() => handleSelectServiceFromHome('neuropsychology-rehabilitation')} className="hover:text-brand-gold transition-colors text-left">Neuropsychology & Stroke Rehab</button></li>
              <li><button onClick={() => handleSelectServiceFromHome('adhd-autism-specialty')} className="hover:text-brand-gold transition-colors text-left">ADHD & Autism Specialist Suite</button></li>
              <li><button onClick={() => handleSelectServiceFromHome('adult-psychotherapy')} className="hover:text-brand-gold transition-colors text-left">Cognitive Psychotherapy & ERP Suite</button></li>
            </ul>
          </div>

          {/* Contact Details & Maps */}
          <div className="md:col-span-3 space-y-4 text-xs">
            <h4 className="font-serif-title text-base font-bold text-brand-gold">Bhopal Clinic Address</h4>
            <p className="text-slate-400 leading-relaxed">
              <strong>The Mind Cushion</strong><br />
              273, Gomti Villa, 4th Floor, Near Sargam Cinema,<br />
              Zone-II, M P Nagar, Bhopal, MP - 462016
            </p>
            <div className="space-y-1.5 text-slate-400 font-mono text-[11px]">
              <div>Phone: +91 74892 93243 / +91 94073 66228</div>
              <div>Consultation hours: Mon - Sat (10 AM - 8 PM)</div>
            </div>
          </div>

          {/* Accreditation and Legal */}
          <div className="md:col-span-2 space-y-4 text-xs">
            <h4 className="font-serif-title text-base font-bold text-brand-gold">Certification Code</h4>
            <div className="bg-slate-800 p-4 rounded-xl border border-white/5 space-y-2 text-[10px] text-slate-400 font-mono">
              <span className="block font-bold text-brand-teal">RCI REGISTERED</span>
              <p>Rehabilitation Council of India Registration Status: Valid & Active 2026.</p>
              <p className="border-t border-white/5 pt-1 mt-1">EHR Security Class: Grade A HIPAA Compliant.</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & developer credentials */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-500">
          <p>© {new Date().getFullYear()} The Mind Cushion (TMC Bhopal). All Rights Reserved. EST. 2020.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Sitemap Index</a>
          </div>
        </div>
      </footer>

      {/* 8. Unified Appointment Booking Modal */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
          <div className="bg-white border border-brand-sage rounded-3xl p-5 md:p-8 shadow-2xl max-w-2xl w-full max-h-[95vh] overflow-y-auto custom-scrollbar font-sans flex flex-col justify-between">
            
            {/* Header */}
            <div className="flex justify-between items-start border-b border-brand-sage/20 pb-4 mb-4">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] uppercase font-bold text-brand-gold tracking-widest font-mono">Clinical Workstation</span>
                  <span className="bg-brand-teal/10 text-brand-teal text-[8px] font-mono px-2 py-0.5 rounded-full font-bold">Step {bookingStep} of 5</span>
                </div>
                <h3 className="font-serif-title text-xl sm:text-2xl font-bold text-brand-teal">Schedule Speciality Intake</h3>
              </div>
              <button 
                onClick={() => setIsBookingModalOpen(false)}
                className="text-slate-400 hover:text-slate-800 p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                title="Close scheduler"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Stepper Progress Bar */}
            <div className="w-full bg-slate-100 h-1.5 rounded-full mb-6 flex overflow-hidden">
              {[1, 2, 3, 4, 5].map((s) => (
                <div 
                  key={s} 
                  className={`flex-1 h-full transition-all duration-300 ${
                    s <= bookingStep ? 'bg-brand-teal border-r border-white/20' : 'bg-slate-100'
                  }`}
                />
              ))}
            </div>

            {/* Step Contents */}
            <div className="flex-grow space-y-4 text-xs">
              
              {/* STEP 1: Speciality Clinic & Specialist Choice */}
              {bookingStep === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-slate-700 font-bold mb-2 uppercase tracking-wide text-[9px]">Select Speciality Clinic Program</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[
                        { name: 'Neuropsychology & Stroke Rehab', desc: 'Stroke rehab, memory drills, cognitive recovery patterns.', icon: BrainCircuit },
                        { name: 'Child Guidance & Dyslexia Clinic', desc: 'Learning checks, dyslexia metrics, school reports.', icon: HeartPulse },
                        { name: 'ADHD & Autism Specialist Suite', desc: 'Attentional focus audits, sensory, hyperactive checks.', icon: Sparkles },
                        { name: 'Cognitive Psychotherapy & ERP Suite', desc: 'OCD handwash loops, obsessional intrusive ideas, CBT.', icon: Heart },
                        { name: 'General Mental Health & Stress', desc: 'Insomnia management, chronic panic, work-burnout.', icon: ShieldCheck }
                      ].map((clinic) => {
                        const Icon = clinic.icon;
                        const isSelected = bookingClinicCategory === clinic.name;
                        return (
                          <button
                            key={clinic.name}
                            type="button"
                            onClick={() => setBookingClinicCategory(clinic.name)}
                            className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex gap-3 items-start ${
                              isSelected 
                                ? 'border-brand-teal bg-brand-teal/5 shadow-sm ring-1 ring-brand-teal' 
                                : 'border-slate-200 hover:border-brand-sage bg-slate-50/50'
                            }`}
                          >
                            <div className={`p-1.5 rounded-lg shrink-0 ${isSelected ? 'bg-brand-teal text-white' : 'bg-slate-200/60 text-slate-500'}`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <strong className="block text-brand-teal text-[11px] font-bold">{clinic.name}</strong>
                              <span className="block text-[10px] text-slate-400 mt-0.5 leading-snug">{clinic.desc}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block text-slate-700 font-bold mb-2 uppercase tracking-wide text-[9px]">Select Clinical Specialist</label>
                      <div className="space-y-2">
                        {[
                          { id: 'dr-richa', name: 'Dr. Richa Priyamvada', title: 'Director & Clinical Neuropsychologist' },
                          { id: 'miss-soumya', name: 'Miss Soumya Sharma', title: 'Consultant Clinical Psychologist' }
                        ].map((doc) => {
                          const isSelected = bookingExpert === doc.id;
                          return (
                            <button
                              key={doc.id}
                              type="button"
                              onClick={() => setBookingExpert(doc.id)}
                              className={`w-full p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                                isSelected 
                                  ? 'border-brand-teal bg-brand-teal/5 ring-1 ring-brand-teal' 
                                  : 'border-slate-200 hover:border-brand-sage bg-slate-50/50'
                              }`}
                            >
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] ${
                                isSelected ? 'bg-brand-teal text-white' : 'bg-slate-300 text-slate-600'
                              }`}>
                                {doc.name.split(' ')[1][0]}
                              </div>
                              <div>
                                <strong className="block text-slate-800 text-[10px] font-bold">{doc.name}</strong>
                                <span className="block text-[9px] text-slate-400">{doc.title}</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-2 uppercase tracking-wide text-[9px]">Consultation Mode</label>
                      <div className="space-y-2">
                        {[
                          { id: 'In-Person', label: 'In-Person Consultation', detail: 'Zone-II, M P Nagar Clinic, Bhopal' },
                          { id: 'Video Consultation', label: 'Video Consultation', detail: 'TMC HIPAA-Secure Video Call' }
                        ].map((mode) => {
                          const isSelected = bookingType === mode.id;
                          return (
                            <button
                              key={mode.id}
                              type="button"
                              onClick={() => setBookingType(mode.id)}
                              className={`w-full p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                                isSelected 
                                  ? 'border-brand-teal bg-brand-teal/5 ring-1 ring-brand-teal' 
                                  : 'border-slate-200 hover:border-brand-sage bg-slate-50/50'
                              }`}
                            >
                              <strong className="block text-brand-teal text-[10px] font-bold">{mode.label}</strong>
                              <span className="block text-[9px] text-slate-400">{mode.detail}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Interactive Date & Slot Selection */}
              {bookingStep === 2 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-slate-700 font-bold mb-2 uppercase tracking-wide text-[9px]">Select Appointment Date</label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {availableDatesList.filter(d => d.active).map((day) => {
                        const isSelected = bookingDate === day.date;
                        return (
                          <button
                            key={day.date}
                            type="button"
                            onClick={() => setBookingDate(day.date)}
                            className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col justify-center items-center ${
                              isSelected 
                                ? 'bg-brand-teal text-white border-brand-teal ring-1 ring-brand-teal shadow-md' 
                                : 'bg-slate-50 border-slate-200 hover:border-brand-sage text-slate-600'
                            }`}
                          >
                            <span className={`text-[9px] font-bold uppercase tracking-wider ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>
                              {day.label}
                            </span>
                            <span className="text-base font-extrabold mt-0.5">{day.dayNum}</span>
                            <span className={`text-[8px] mt-1 block font-mono ${isSelected ? 'text-brand-gold' : 'text-slate-400'}`}>
                              {day.monthLabel}
                            </span>
                          </button>
                        );
                      })}
                      {availableDatesList.filter(d => d.active).length === 0 && (
                        <p className="col-span-full text-center text-xs text-rose-500 py-4">No active booking dates available. Please check back later or contact clinic admin.</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-2 uppercase tracking-wide text-[9px]">Available Intestinal Time Slots</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {availableTimeSlotsList.filter(s => s.active).map((slot) => {
                        const isSelected = bookingTime === slot.time;
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={() => setBookingTime(slot.time)}
                            className={`p-3 rounded-xl border text-center transition-all cursor-pointer relative ${
                              isSelected 
                                ? 'bg-brand-teal text-white border-brand-teal font-bold shadow-md' 
                                : 'bg-slate-50 border-slate-200 hover:border-brand-sage text-slate-700'
                            }`}
                          >
                            {slot.recommended && (
                              <span className={`absolute -top-1.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full text-[7px] font-bold uppercase font-mono tracking-wider ${
                                isSelected ? 'bg-brand-gold text-brand-teal' : 'bg-emerald-100 text-emerald-800'
                              }`}>
                                REC
                              </span>
                            )}
                            <span className="block text-[11px] font-mono">{slot.time}</span>
                          </button>
                        );
                      })}
                      {availableTimeSlotsList.filter(s => s.active).length === 0 && (
                        <p className="col-span-full text-center text-xs text-rose-500 py-4">No active time slots available. Please check back later or contact clinic admin.</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Patient Contact Registration */}
              {bookingStep === 3 && (
                <div className="space-y-4">
                  <div className="bg-brand-teal/5 border border-brand-teal/10 p-3.5 rounded-2xl flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                    <p className="text-[10px] text-brand-teal leading-normal">
                      <strong>Direct Registry Sync:</strong> Submitting this secure form compiles the record directly into the TMC Patient Portal database. Make sure to use an active email and phone number to track your RCI diagnosis queue.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">Patient Full Name *</label>
                      <input
                        type="text"
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        required
                        placeholder="e.g. Anand Sen"
                        className="w-full p-2.5 border border-brand-sage rounded-xl focus:outline-brand-teal text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">Contact Phone Number *</label>
                      <input
                        type="tel"
                        value={bookingPhone}
                        onChange={(e) => setBookingPhone(e.target.value)}
                        required
                        placeholder="e.g. +91 74892 93243"
                        className="w-full p-2.5 border border-brand-sage rounded-xl focus:outline-brand-teal text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Patient Email Address *</label>
                    <input
                      type="email"
                      value={bookingEmail}
                      onChange={(e) => setBookingEmail(e.target.value)}
                      required
                      placeholder="e.g. patient@tmc.com"
                      className="w-full p-2.5 border border-brand-sage rounded-xl focus:outline-brand-teal text-xs"
                    />
                  </div>
                </div>
              )}

              {/* STEP 4: Specialized Clinical Screening Intake */}
              {bookingStep === 4 && (
                <div className="space-y-4">
                  <div className="bg-amber-50 border border-brand-gold/20 p-3.5 rounded-2xl">
                    <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider block font-mono mb-1">Pre-Screening: {bookingClinicCategory}</span>
                    <p className="text-[10px] text-slate-600 leading-normal">
                      Please answer these brief clinical screening indicators. This allows our senior psychologists to prepare standard ERP hierarchies or cognitive assessments beforehand.
                    </p>
                  </div>

                  {INTAKE_QUESTIONS[bookingClinicCategory]?.map((qObj, index) => (
                    <div key={index} className="space-y-1.5">
                      <label className="block text-slate-700 font-semibold">{qObj.question}</label>
                      <div className="flex flex-wrap gap-1.5">
                        {qObj.options.map((opt) => {
                          const isAnswered = bookingIntakeAnswers[qObj.question] === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setBookingIntakeAnswers(prev => ({ ...prev, [qObj.question]: opt }))}
                              className={`px-3 py-2 rounded-lg border text-left transition-all text-[10px] font-medium cursor-pointer ${
                                isAnswered 
                                  ? 'bg-brand-teal text-white border-brand-teal font-semibold' 
                                  : 'bg-slate-50 border-slate-200 hover:border-brand-sage text-slate-600'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Additional Symptoms & Clinical History</label>
                    <textarea
                      rows={2}
                      value={bookingSymptoms}
                      onChange={(e) => setBookingSymptoms(e.target.value)}
                      placeholder="List any sleep patterns, history of medications, or specific behavioral challenges..."
                      className="w-full border border-brand-sage rounded-xl p-2.5 focus:outline-brand-teal text-[11px]"
                    />
                  </div>
                </div>
              )}

              {/* STEP 5: Confidentiality Review & Submit */}
              {bookingStep === 5 && (
                <div className="space-y-4">
                  <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl space-y-2.5">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                      <strong className="text-emerald-800 text-xs font-serif-title uppercase tracking-wider">RCI & HIPAA Standardized Intake</strong>
                    </div>
                    <p className="text-[10px] text-emerald-800 leading-relaxed">
                      By submitting this registration, you authorize The Mind Cushion (TMC Bhopal) to hold patient information securely in our encrypted EHR database. All diagnostics, counseling sessions, and psychological screening archives are fully confidential.
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3">
                    <h4 className="font-bold text-slate-700 uppercase tracking-wide text-[9px]">Consultation Summary</h4>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[11px] leading-normal text-slate-600">
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase font-bold">Patient</span>
                        <strong>{bookingName}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase font-bold">Speciality Clinic</span>
                        <strong className="text-brand-teal">{bookingClinicCategory}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase font-bold">Specialist Match</span>
                        <strong>{bookingExpert === 'dr-richa' ? 'Dr. Richa Priyamvada' : 'Miss Soumya Sharma'}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase font-bold">Schedule Slot</span>
                        <strong className="text-brand-gold">{bookingDate} • {bookingTime}</strong>
                      </div>
                      <div className="col-span-2">
                        <span className="text-slate-400 block text-[9px] uppercase font-bold">Consultation Mode</span>
                        <strong>{bookingType}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Actions / Footer Buttons */}
            <div className="flex justify-between items-center border-t border-brand-sage/20 pt-4 mt-6">
              {bookingStep > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 px-4 rounded-xl font-bold uppercase tracking-wider flex items-center gap-1 transition-all text-[10px] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
              ) : (
                <div />
              )}

              {bookingStep < 5 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="bg-brand-teal hover:bg-brand-teal/95 text-white py-2.5 px-5 rounded-xl font-bold uppercase tracking-wider flex items-center gap-1 transition-all text-[10px] cursor-pointer shadow-sm"
                >
                  Next Step <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleBookingSubmit}
                  disabled={isBookingSubmitting}
                  className="bg-brand-teal hover:bg-brand-teal/95 text-white py-3 px-6 rounded-xl font-extrabold uppercase tracking-wider transition-all disabled:bg-slate-400 cursor-pointer flex items-center gap-1 text-[11px]"
                >
                  {isBookingSubmitting ? (
                    <>Locking Diagnostic Slot...</>
                  ) : (
                    <>
                      Confirm Clinical Booking <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0" />
                    </>
                  )}
                </button>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
