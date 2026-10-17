import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, Mail, MapPin, Calendar, Clock, AlertTriangle, Menu, X, 
  ChevronRight, BrainCircuit, HeartPulse, ShieldCheck, Heart, Sparkles,
  ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, Activity, Award, Info, User, Video
} from 'lucide-react';

import { addAppointment, getAvailableDates, getAvailableTimeSlots, AvailableDate, AvailableTimeSlot } from './lib/appointmentsStore';
import { SERVICES_LIST, PREMIUM_PACKAGES, getIconComponent } from './servicesData';
import GooglePayButton from '@google-pay/button-react';

// Core Views
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { TeamView } from './components/TeamView';
import { ServicesView } from './components/ServicesView';
import { ResearchView } from './components/ResearchView';
import { BlogsView } from './components/BlogsView';
import { PatientPortal } from './components/PatientPortal';
import { DoctorPortal } from './components/DoctorPortal';
import { AdminPanel } from './components/AdminPanel';
import GalleryView from './components/GalleryView';

// Core Components
import { TMCLogo } from './components/TMCLogo';
import { AIChatbot } from './components/AIChatbot';

const calculateDynamicTimeSlot = (startTimeStr: string, durationStr: string): string => {
  const startPart = startTimeStr.split(' - ')[0] || startTimeStr;
  const match = startPart.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return startTimeStr;
  
  let hour = parseInt(match[1]);
  let min = parseInt(match[2]);
  const ampm = match[3].toUpperCase();
  
  if (ampm === 'PM' && hour !== 12) hour += 12;
  if (ampm === 'AM' && hour === 12) hour = 0;
  
  let durationMinutes = 60; // default
  const durLower = durationStr.toLowerCase();
  
  if (durLower.includes('45 min')) {
    durationMinutes = 45;
  } else if (durLower.includes('60 min') || durLower.includes('1 hour')) {
    durationMinutes = 60;
  } else if (durLower.includes('2.5 hour')) {
    durationMinutes = 150;
  } else if (durLower.includes('2 hour')) {
    durationMinutes = 120;
  } else if (durLower.includes('3–4 hour') || durLower.includes('3-4 hour') || durLower.includes('3.5 hour')) {
    durationMinutes = 210; // 3.5 hours
  } else if (durLower.includes('3 hour')) {
    durationMinutes = 180;
  } else if (durLower.includes('full diagnostic battery') || durLower.includes('contractual')) {
    durationMinutes = 180; // 3 hours
  }
  
  const startTotalMinutes = hour * 60 + min;
  const endTotalMinutes = startTotalMinutes + durationMinutes;
  
  const endHour24 = Math.floor(endTotalMinutes / 60) % 24;
  const endMin = endTotalMinutes % 60;
  
  const endAmPm = endHour24 >= 12 ? 'PM' : 'AM';
  let endHour = endHour24 % 12;
  if (endHour === 0) endHour = 12;
  
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${startPart} - ${endHour}:${pad(endMin)} ${endAmPm}`;
};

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

const getMappedIntakeCategory = (clinic: string): string => {
  const c = (clinic || '').toLowerCase();
  if (c.includes('neuro') || c.includes('cognitive retraining') || c.includes('biofeedback') || c.includes('stroke') || c.includes('brain')) {
    return 'Neuropsychology & Stroke Rehab';
  }
  if (c.includes('child') || c.includes('dyslexia') || c.includes('autism') || c.includes('adhd') || c.includes('other psychological') || c.includes('iq')) {
    return 'Child Guidance & Dyslexia Clinic';
  }
  if (c.includes('cbt') || c.includes('erp') || c.includes('psychotherapy') || c.includes('personality') || c.includes('evaluation') || c.includes('marital') || c.includes('family') || c.includes('relationship')) {
    return 'Cognitive Psychotherapy & ERP Suite';
  }
  return 'General Mental Health & Stress';
};

const stepVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 50 : -50,
    opacity: 0
  })
};

export default function App() {
  const [currentView, setCurrentView] = useState<string>(() => {
    return localStorage.getItem('tmc_current_view') || 'home';
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<string | null>(() => {
    return localStorage.getItem('tmc_selected_service_category');
  });
  const [selectedExpertId, setSelectedExpertId] = useState<string | null>(() => {
    return localStorage.getItem('tmc_selected_expert_id');
  });

  // Keep localStorage in sync with our navigation states
  useEffect(() => {
    localStorage.setItem('tmc_current_view', currentView);
  }, [currentView]);

  useEffect(() => {
    if (selectedServiceCategory) {
      localStorage.setItem('tmc_selected_service_category', selectedServiceCategory);
    } else {
      localStorage.removeItem('tmc_selected_service_category');
    }
  }, [selectedServiceCategory]);

  useEffect(() => {
    if (selectedExpertId) {
      localStorage.setItem('tmc_selected_expert_id', selectedExpertId);
    } else {
      localStorage.removeItem('tmc_selected_expert_id');
    }
  }, [selectedExpertId]);

  // Appointment Modal State
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingDirection, setBookingDirection] = useState(1); // 1 for next, -1 for back
  const [bookingClinicCategory, setBookingClinicCategory] = useState('Psychotherapy');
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
  const [bookingServiceId, setBookingServiceId] = useState<string | null>(null);
  const [bookingIsPackage, setBookingIsPackage] = useState(false);
  const [lastCreatedAppointmentId, setLastCreatedAppointmentId] = useState<string | null>(null);
  const [bookingPaymentSuccess, setBookingPaymentSuccess] = useState(false);
  const [bookingActiveTab, setBookingActiveTab] = useState<'specialties' | 'packages'>('specialties');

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

  // Sync booking time duration with selected service selection
  useEffect(() => {
    if (bookingTime) {
      const currentService = SERVICES_LIST.find(s => s.id === bookingServiceId);
      const currentPackage = PREMIUM_PACKAGES.find(p => p.id === bookingServiceId);
      const duration = currentService?.duration || (currentPackage ? 'Full Diagnostic Battery' : '60 Minutes');
      
      const startPart = bookingTime.split(' - ')[0] || bookingTime;
      const dynamic = calculateDynamicTimeSlot(startPart, duration);
      if (bookingTime !== dynamic) {
        setBookingTime(dynamic);
      }
    }
  }, [bookingServiceId, bookingTime]);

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

  const handleOpenBookingWithExpert = (expertId?: string, serviceId?: string, isPackage?: boolean) => {
    setLastCreatedAppointmentId(null);
    setBookingPaymentSuccess(false);
    if (expertId) {
      setBookingExpert(expertId);
    }
    if (serviceId) {
      setBookingServiceId(serviceId);
      setBookingIsPackage(!!isPackage);
      
      if (isPackage) {
        const pkg = PREMIUM_PACKAGES.find(p => p.id === serviceId);
        if (pkg) {
          setBookingClinicCategory(pkg.name);
        }
      } else {
        const svc = SERVICES_LIST.find(s => s.id === serviceId);
        if (svc) {
          setBookingClinicCategory(svc.name);
          if (svc.modes.length === 1) {
            setBookingType(svc.modes[0] === 'In-Person Only' ? 'In-Person' : svc.modes[0]);
          } else {
            setBookingType('In-Person');
          }
        }
      }
    } else {
      setBookingServiceId(null);
      setBookingIsPackage(false);
      setBookingClinicCategory('Psychotherapy');
      setBookingType('In-Person');
    }

    setBookingDirection(1);
    setBookingStep(1);
    setBookingIntakeAnswers({});
    setIsBookingModalOpen(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingEmail.trim() || !bookingPhone.trim()) {
      alert("Please fill out all required patient contact fields in Step 3.");
      setBookingDirection(-1);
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
        intakeAnswers: intakeAnswersList,
        serviceId: bookingServiceId || undefined,
        paymentStatus: 'Unpaid'
      });

      // Dispatch high-priority email notification to care team
      fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          patientName: bookingName,
          phone: bookingPhone,
          email: bookingEmail.trim().toLowerCase(),
          clinicCategory: bookingClinicCategory || 'General Clinical Psychology Consultation',
          needs: bookingSymptoms || `Selected slot: ${bookingDate} at ${bookingTime} with expert ${bookingExpert}.`
        })
      })
      .then(res => res.json())
      .then(data => {
        console.log('[Booking Email Triage Dispatch]', data);
      })
      .catch(err => {
        console.error('[Booking Email Triage Dispatch Failed]', err);
      });

      setIsBookingSubmitting(false);

      if (bookingServiceId === 'corporate-wellness' || bookingClinicCategory.toLowerCase().includes('corporate')) {
        setIsBookingModalOpen(false);
        alert(`Thank you! Your Corporate Proposal Request has been dispatched to our Executive Care Panel.`);
        
        // Reset
        setBookingName('');
        setBookingEmail('');
        setBookingPhone('');
        setBookingSymptoms('');
        setBookingStep(1);
        setBookingClinicCategory('Psychotherapy');
        setBookingIntakeAnswers({});
        setBookingServiceId(null);
        setBookingIsPackage(false);
        
        // Navigate to patient portal
        setCurrentView('patient');
      } else {
        setLastCreatedAppointmentId(added.id);
        setBookingPaymentSuccess(false);
        setBookingStep(6);
      }
    }, 1500);
  };

  const nextStep = () => {
    setBookingDirection(1);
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
    setBookingDirection(-1);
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
      <div className="bg-gradient-to-r from-brand-teal to-teal-950 text-white border-b border-brand-teal/80 py-2 shadow-inner">
        <div className="max-w-7xl mx-auto w-full px-6 md:px-12 flex flex-row justify-between items-center text-[10px] md:text-[11px] gap-6 font-mono overflow-x-auto scrollbar-none whitespace-nowrap">
          <div className="flex flex-row gap-5 items-center shrink-0">
            <a href="tel:+917489293243" className="flex items-center gap-1.5 hover:text-brand-gold transition-colors duration-200">
              <Phone className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <span>+91 74892 93243</span>
            </a>
            <span className="text-brand-sage/30">|</span>
            <a href="mailto:infothemindcushion@gmail.com" className="flex items-center gap-1.5 hover:text-brand-gold transition-colors duration-200">
              <Mail className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <span>infothemindcushion@gmail.com</span>
            </a>
            <span className="text-brand-sage/30">|</span>
            <span className="flex items-center gap-1.5 cursor-default">
              <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <span>273, Gomati Villa, Zone-II, M P Nagar, Bhopal</span>
            </span>
          </div>
          <div className="flex gap-4 items-center shrink-0">
            <div className="flex items-center gap-1.5 bg-white/5 border border-brand-sage/20 px-2.5 py-0.5 rounded-full text-[9px] font-semibold text-brand-gold">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
              <span>Psychotherapeutic Care • Estd. 2020</span>
            </div>
            <button 
              onClick={() => setCurrentView('patient')}
              className="text-brand-sage hover:text-white transition-colors duration-200 cursor-pointer text-[10px] uppercase font-bold"
            >
              Patient Portal
            </button>
            <span className="text-brand-sage/30">|</span>
            <button 
              onClick={() => setCurrentView('doctor')}
              className="text-brand-sage hover:text-white transition-colors duration-200 cursor-pointer text-[10px] uppercase font-bold"
            >
              Faculty Space
            </button>
            <span className="text-brand-sage/30">|</span>
            <button 
              onClick={() => setCurrentView('admin')}
              className="bg-brand-teal/20 text-brand-sage hover:text-white hover:bg-brand-teal/50 hover:border-brand-sage transition-all duration-300 cursor-pointer text-[10px] uppercase font-bold border border-brand-sage/20 px-3 py-0.5 rounded-full"
            >
              Admin Panel
            </button>
          </div>
        </div>
      </div>

      {/* 3. Main Premium Header & Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-brand-sage/15 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-3 flex justify-between items-center gap-4">
          <div 
            onClick={() => { setCurrentView('home'); setSelectedServiceCategory(null); }}
            className="cursor-pointer transition-transform hover:scale-[1.02] duration-300 shrink-0"
          >
            <TMCLogo size={42} />
          </div>

          {/* Desktop Navigation Menus (PRD Compliant Structure) */}
          <nav className="hidden lg:flex items-center justify-center gap-1.5 lg:gap-2.5 xl:gap-3 text-xs lg:text-[12px] xl:text-[13px] font-bold uppercase tracking-wider text-slate-700 flex-grow max-w-5xl">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
              { id: 'services', label: 'Clinical Services' },
              { id: 'team', label: 'Our Experts' },
              { id: 'gallery', label: '3D Gallery' },
              { id: 'blogs', label: 'Resources' },
              { id: 'patient', label: 'Patient Portal' },
              { id: 'doctor', label: 'Faculty Portal' },
              { id: 'admin', label: 'Admin Console' }
            ].map((menu) => {
              const isSelected = currentView === menu.id;
              
              return (
                <button
                  key={menu.id}
                  onClick={() => {
                    setCurrentView(menu.id);
                    setSelectedServiceCategory(null);
                  }}
                  className={`px-2 py-2 cursor-pointer transition-colors duration-300 relative font-semibold hover:text-brand-teal select-none whitespace-nowrap ${
                    isSelected ? 'text-brand-teal font-extrabold font-sans' : 'text-slate-600 font-sans'
                  }`}
                >
                  <span className="relative z-10">{menu.label}</span>
                  {isSelected && (
                    <motion.div 
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-1.5 right-1.5 h-[2.5px] bg-brand-gold rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* CTA Button & Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsBookingModalOpen(true)}
              className="hidden sm:flex bg-brand-teal hover:bg-brand-teal/95 active:scale-95 text-white py-2 px-5 rounded-full text-[10.5px] font-bold uppercase tracking-wider transition-all shadow-[0_2px_10px_rgba(15,118,110,0.15)] hover:shadow-[0_4px_12px_rgba(15,118,110,0.25)] items-center gap-2 cursor-pointer border border-brand-teal/20"
            >
              <Calendar className="w-3.5 h-3.5 text-brand-gold shrink-0 animate-pulse" /> 
              <span>Book Appointment</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-brand-teal hover:bg-brand-cream rounded-lg cursor-pointer transition-colors duration-200"
              title="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* 4. Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-brand-sage/30 p-6 space-y-4 shadow-md font-sans">
          <div className="flex flex-col gap-3.5 text-xs font-bold uppercase tracking-widest text-slate-600">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
              { id: 'services', label: 'Clinical Services' },
              { id: 'team', label: 'Our Experts' },
              { id: 'gallery', label: '3D Gallery' },
              { id: 'blogs', label: 'Resources' },
              { id: 'patient', label: 'Patient Portal' },
              { id: 'doctor', label: 'Faculty Portal' },
              { id: 'admin', label: 'Admin Console' }
            ].map((menu) => {
              const isSelected = currentView === menu.id;
              
              return (
                <button
                  key={menu.id}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setCurrentView(menu.id);
                    setSelectedServiceCategory(null);
                  }}
                  className={`text-left hover:text-brand-teal transition-colors py-1 ${
                    isSelected ? 'text-brand-teal pl-2 border-l-2 border-brand-gold font-extrabold' : ''
                  }`}
                >
                  {menu.label}
                </button>
              );
            })}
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
            onLaunchScreening={handleLaunchScreeningFromHome}
          />
        )}
        {currentView === 'research' && <ResearchView />}
        {currentView === 'gallery' && <GalleryView />}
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
      <footer className="relative bg-slate-950 text-slate-200 font-sans border-t border-brand-gold/20 overflow-hidden">
        {/* Top Accent Gradient Border */}
        <div className="h-[3px] w-full bg-gradient-to-r from-brand-teal via-brand-gold to-brand-teal" />
        
        {/* Background Ambient Glow */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-teal/[0.03] rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-brand-gold/[0.02] rounded-full blur-3xl pointer-events-none translate-x-1/2 translate-y-1/2" />

        <div className="relative z-10 max-w-7xl mx-auto pt-16 pb-12 px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-800/60">
            
            {/* Column 1: Brand & Core Mission (col-span-4) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="space-y-3">
                <TMCLogo darkBg={true} />
                <p className="text-xs text-brand-gold/95 font-mono uppercase tracking-widest font-bold">
                  Neuropsychology & Clinical Outpatient Suite
                </p>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light max-w-sm">
                The Mind Cushion is a premier specialized clinical hub incorporating computer-assisted neurocognitive retraining, certified developmental screening, and gold-standard evidence-based psychotherapies. Guided by Rehabilitation Council of India ethical guidelines.
              </p>
              <div className="flex flex-wrap gap-4 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-[10px] font-semibold text-slate-300 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Fully Secure
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-[10px] font-semibold text-slate-300 font-mono">
                  <Heart className="w-3.5 h-3.5 text-rose-500" /> RCI Compliant
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-[10px] font-semibold text-slate-300 font-mono">
                  <Activity className="w-3.5 h-3.5 text-brand-gold" /> EHR Certified
                </span>
              </div>
            </div>

            {/* Column 2: Specialty Suites (col-span-3) */}
            <div className="lg:col-span-3 space-y-5">
              <h4 className="font-serif-title text-sm font-extrabold uppercase tracking-widest text-brand-gold border-b border-slate-800/80 pb-2">
                Speciality Practices
              </h4>
              <ul className="space-y-3 text-xs">
                {[
                  { id: 'child-guidance-clinic', label: 'Child Guidance & Dyslexia Clinic' },
                  { id: 'neuropsychology-rehabilitation', label: 'Neuropsychology & Stroke Rehab' },
                  { id: 'adhd-autism-specialty', label: 'ADHD & Autism Specialist Suite' },
                  { id: 'adult-psychotherapy', label: 'Cognitive Psychotherapy & ERP' },
                ].map((suite) => (
                  <li key={suite.id}>
                    <button 
                      onClick={() => handleSelectServiceFromHome(suite.id)} 
                      className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors duration-200 text-left cursor-pointer bg-transparent border-none p-0"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-brand-gold opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      <span className="font-light">{suite.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Patient & Clinician Resources (col-span-2) */}
            <div className="lg:col-span-2 space-y-5">
              <h4 className="font-serif-title text-sm font-extrabold uppercase tracking-widest text-brand-gold border-b border-slate-800/80 pb-2">
                Quick Actions
              </h4>
              <ul className="space-y-3 text-xs">
                {[
                  { view: 'patient', label: 'Patient Digital Portal' },
                  { view: 'doctor', label: 'Clinician Workspace' },
                  { view: 'research', label: 'Research & Internships' },
                  { view: 'blogs', label: 'Therapy & Insights Blog' },
                  { view: 'about', label: 'Accreditation & About Us' },
                ].map((res) => (
                  <li key={res.view}>
                    <button 
                      onClick={() => setCurrentView(res.view)} 
                      className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors duration-200 text-left cursor-pointer bg-transparent border-none p-0"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-brand-teal opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      <span className="font-light">{res.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Location & Direct Triage (col-span-3) */}
            <div className="lg:col-span-3 space-y-5">
              <h4 className="font-serif-title text-sm font-extrabold uppercase tracking-widest text-brand-gold border-b border-slate-800/80 pb-2">
                Campus Location
              </h4>
              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <div className="text-slate-400 leading-relaxed font-light">
                    <strong className="text-slate-300 font-semibold block mb-0.5">MP Nagar Campus</strong>
                    273, Gomti Villa, 4th Floor,<br />
                    Near Sargam Cinema, Zone-II,<br />
                    Bhopal, Madhya Pradesh - 462016
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                  <div className="text-slate-400 font-mono">
                    <p className="text-slate-300 font-semibold text-xs">+91 74892 93243</p>
                    <p className="text-[10px] text-slate-500 font-light">Clinic Intake Coordinators</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                  <div className="text-slate-400 font-mono">
                    <p className="text-slate-300 hover:text-white transition-colors text-xs">
                      infothemindcushion@gmail.com
                    </p>
                    <p className="text-[10px] text-slate-500 font-light">Triage & Administrative Office</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-brand-gold shrink-0" />
                  <div className="text-slate-400">
                    <p className="text-slate-300 text-xs font-semibold">10:00 AM – 8:00 PM</p>
                    <p className="text-[10px] text-slate-500 font-mono font-light">Monday through Saturday</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Clinical Disclaimer Block */}
          <div className="py-8 border-b border-slate-800/60">
            <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-5 md:p-6 space-y-3.5 max-w-7xl mx-auto">
              <div className="flex items-center gap-2 text-brand-gold font-mono text-[10px] font-extrabold uppercase tracking-wider">
                <Info className="w-4 h-4 text-brand-gold shrink-0" />
                Statutory Clinical Disclosure & Crisis Guidelines
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                <span className="font-semibold text-slate-300">Outpatient Services Notice:</span> The Mind Cushion (TMC) operates strictly as an outpatient specialty mental healthcare clinic for planned diagnostic testing, cognitive rehabilitation, and clinical psychotherapeutic treatment. <span className="font-semibold text-brand-gold">We do not provide 24/7 psychiatric emergency crisis intervention or emergency hospital admission.</span> If you, a loved one, or someone you are assisting is experiencing acute psychotic crises, severe self-harm ideation, suicide risk, or violent distress, please immediately contact your nearest major medical hospital emergency department, local municipal emergency responders, or dial licensed national helpline networks (such as <span className="font-semibold font-mono text-slate-300">KIRAN Mental Health Helpline: 1800-599-0019</span> or emergency hotline <span className="font-semibold font-mono text-slate-300">112</span>). All diagnostic and psychological evaluations are supervised and signed by registered clinical experts following international classification standards (DSM-5 / ICD-11).
              </p>
            </div>
          </div>

          {/* Bottom Bar: Copyright, legal links */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-slate-500 font-light">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
              <p>© {new Date().getFullYear()} The Mind Cushion (TMC Bhopal). All Rights Reserved.</p>
              <span className="hidden sm:inline text-slate-700">|</span>
              <p className="text-slate-600">Registered Outpatient Mental Healthcare Facility • Bhopal Jurisdiction</p>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-xs">
              <button onClick={() => setCurrentView('about')} className="hover:text-brand-gold transition-colors font-medium bg-transparent border-none p-0 cursor-pointer">About Licensing</button>
              <button onClick={() => setCurrentView('research')} className="hover:text-brand-gold transition-colors font-medium bg-transparent border-none p-0 cursor-pointer">Academic Research</button>
              <a href="#" className="hover:text-brand-gold transition-colors font-medium">Privacy Policy</a>
              <a href="#" className="hover:text-brand-gold transition-colors font-medium">Terms of Use</a>
            </div>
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
                  <span className="bg-brand-teal/10 text-brand-teal text-[8px] font-mono px-2 py-0.5 rounded-full font-bold">
                    {bookingStep === 6 ? 'Secure Checkout' : `Step ${bookingStep} of 5`}
                  </span>
                </div>
                <h3 className="font-serif-title text-xl sm:text-2xl font-bold text-brand-teal">
                  {bookingStep === 6 ? 'Clinical Session Checkout' : 'Schedule Speciality Intake'}
                </h3>
              </div>
              <button 
                onClick={() => {
                  if (bookingStep === 6 && !bookingPaymentSuccess) {
                    if (confirm("Are you sure you want to close? Your appointment slot is held tentatively but will remain unconfirmed in the Patient Portal until paid.")) {
                      setIsBookingModalOpen(false);
                      setCurrentView('patient');
                    }
                  } else {
                    setIsBookingModalOpen(false);
                  }
                }}
                className="text-slate-400 hover:text-slate-800 p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                title="Close scheduler"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Stepper Progress Bar */}
            <div className="w-full bg-slate-100 h-1.5 rounded-full mb-6 flex overflow-hidden">
              {[1, 2, 3, 4, 5, 6].map((s) => (
                <div 
                  key={s} 
                  className={`flex-1 h-full transition-all duration-300 ${
                    s <= bookingStep ? 'bg-brand-teal border-r border-white/20' : 'bg-slate-100'
                  }`}
                />
              ))}
            </div>

            {/* Step Contents */}
            <div className="flex-grow text-xs overflow-x-hidden relative min-h-[440px] flex flex-col justify-start py-1">
              <AnimatePresence mode="wait" custom={bookingDirection}>
                {bookingStep === 1 && (
                  <motion.div
                    key={1}
                    custom={bookingDirection}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="space-y-4 w-full animate-in fade-in slide-in-from-right-4 duration-300"
                  >
                    {bookingServiceId ? (
                      <div>
                        <div className="bg-brand-teal/5 border border-brand-teal/20 p-4 rounded-2xl flex items-center justify-between gap-4 shadow-xs">
                          <div className="space-y-1">
                            <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider font-mono">Selected Clinical Protocol</span>
                            <strong className="block text-brand-teal text-[13px] font-serif font-bold">{bookingClinicCategory}</strong>
                            <div className="flex flex-wrap items-center gap-2 mt-0.5 text-[10px] text-slate-500 font-mono">
                              <span>{SERVICES_LIST.find(s => s.id === bookingServiceId)?.duration || (PREMIUM_PACKAGES.some(p => p.id === bookingServiceId) ? 'Full Diagnostic Battery' : '30-45 mins')}</span>
                              <span>•</span>
                              <span className="text-brand-gold font-bold">{SERVICES_LIST.find(s => s.id === bookingServiceId)?.priceFormatted || PREMIUM_PACKAGES.find(p => p.id === bookingServiceId)?.priceFormatted || 'Standard Triage'}</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setBookingServiceId(null);
                              setBookingIsPackage(false);
                              setBookingClinicCategory('Psychotherapy');
                            }}
                            className="text-[9px] font-mono font-bold uppercase bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-xl cursor-pointer transition-colors border border-slate-200"
                          >
                            Change Service
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                          <label className="block text-slate-700 font-bold uppercase tracking-wide text-[9px]">
                            Select Clinical Program / Diagnostic Suite
                          </label>
                          <div className="flex gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200/50 self-start">
                            <button
                              type="button"
                              onClick={() => setBookingActiveTab('specialties')}
                              className={`px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                                bookingActiveTab === 'specialties'
                                  ? 'bg-white text-brand-teal shadow-xs border border-slate-200/10'
                                  : 'text-slate-500 hover:text-slate-800'
                              }`}
                            >
                              Specialties
                            </button>
                            <button
                              type="button"
                              onClick={() => setBookingActiveTab('packages')}
                              className={`px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                                bookingActiveTab === 'packages'
                                  ? 'bg-white text-brand-teal shadow-xs border border-slate-200/10'
                                  : 'text-slate-500 hover:text-slate-800'
                              }`}
                            >
                              Premium Suites
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-2 max-h-[220px] overflow-y-auto pr-1.5 custom-scrollbar">
                          {bookingActiveTab === 'specialties' ? (
                            SERVICES_LIST.map((s) => {
                              const isSelected = bookingClinicCategory === s.name;
                              const IconComp = getIconComponent(s.iconName);
                              return (
                                <button
                                  key={s.id}
                                  type="button"
                                  onClick={() => {
                                    setBookingClinicCategory(s.name);
                                    setBookingServiceId(s.id);
                                    setBookingIsPackage(false);
                                    if (s.modes.length === 1) {
                                      setBookingType(s.modes[0] === 'In-Person Only' ? 'In-Person' : s.modes[0]);
                                    }
                                  }}
                                  className={`w-full p-3 rounded-2xl border text-left transition-all hover:scale-[1.01] active:scale-[0.99] flex items-start gap-3 cursor-pointer ${
                                    isSelected
                                      ? 'border-brand-teal bg-brand-teal/5 ring-1 ring-brand-teal shadow-xs'
                                      : 'border-slate-200/80 hover:border-brand-sage bg-slate-50/40'
                                  }`}
                                >
                                  <div className={`p-2 rounded-xl shrink-0 ${isSelected ? 'bg-brand-teal text-white' : 'bg-slate-100 text-slate-500'}`}>
                                    <IconComp className="w-4 h-4" />
                                  </div>
                                  <div className="flex-1 min-w-0 space-y-0.5">
                                    <div className="flex justify-between items-start gap-2">
                                      <strong className="block text-slate-800 text-[11px] font-bold truncate leading-tight">{s.name}</strong>
                                      <span className="text-[9.5px] font-mono font-bold text-brand-gold shrink-0 bg-brand-cream border border-brand-sage/35 px-2 py-0.5 rounded-lg">{s.priceFormatted}</span>
                                    </div>
                                    <p className="text-[9.5px] text-slate-500 line-clamp-1 font-light leading-normal">{s.description}</p>
                                    <div className="flex items-center gap-1.5 pt-0.5 text-[8.5px] font-mono text-slate-400">
                                      <span>Duration: {s.duration}</span>
                                      <span>•</span>
                                      <span>Modes: {s.modes.join(', ')}</span>
                                    </div>
                                  </div>
                                </button>
                              );
                            })
                          ) : (
                            PREMIUM_PACKAGES.map((p) => {
                              const isSelected = bookingClinicCategory === p.name;
                              const IconComp = getIconComponent(p.iconName);
                              return (
                                <button
                                  key={p.id}
                                  type="button"
                                  onClick={() => {
                                    setBookingClinicCategory(p.name);
                                    setBookingServiceId(p.id);
                                    setBookingIsPackage(true);
                                    setBookingType('In-Person');
                                  }}
                                  className={`w-full p-3 rounded-2xl border text-left transition-all hover:scale-[1.01] active:scale-[0.99] flex items-start gap-3 cursor-pointer ${
                                    isSelected
                                      ? 'border-brand-teal bg-brand-teal/5 ring-1 ring-brand-teal shadow-xs'
                                      : 'border-slate-200/80 hover:border-brand-sage bg-slate-50/40'
                                  }`}
                                >
                                  <div className={`p-2 rounded-xl shrink-0 ${isSelected ? 'bg-brand-teal text-white' : 'bg-slate-100 text-slate-500'}`}>
                                    <IconComp className="w-4 h-4" />
                                  </div>
                                  <div className="flex-1 min-w-0 space-y-0.5">
                                    <div className="flex justify-between items-start gap-2">
                                      <strong className="block text-slate-800 text-[11px] font-bold truncate leading-tight">{p.name}</strong>
                                      <span className="text-[9.5px] font-mono font-bold text-brand-gold shrink-0 bg-brand-cream border border-brand-sage/35 px-2 py-0.5 rounded-lg">{p.priceFormatted}</span>
                                    </div>
                                    <p className="text-[9.5px] text-slate-500 line-clamp-1 font-light leading-normal">{p.description}</p>
                                    <div className="flex items-center gap-1.5 pt-0.5 text-[8.5px] font-mono text-slate-400">
                                      <span>Full Multidisciplinary Diagnostics</span>
                                      <span>•</span>
                                      <span>Includes: {p.includes.length} standardized tests</span>
                                    </div>
                                  </div>
                                </button>
                              );
                            })
                          )}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-slate-700 font-bold mb-2 uppercase tracking-wide text-[9px]">Select Clinical Specialist</label>
                        <div className="space-y-2">
                          {[
                            { id: 'dr-richa', name: 'Dr. Richa Priyamvada', title: 'Clinical Neuropsychologist' },
                            { id: 'miss-soumya', name: 'Miss Soumya Sharma', title: 'Consultant Clinical Psychologist' }
                          ].map((doc) => {
                            const isSelected = bookingExpert === doc.id;
                            return (
                              <button
                                key={doc.id}
                                type="button"
                                onClick={() => setBookingExpert(doc.id)}
                                className={`w-full p-3 rounded-2xl border text-left transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center gap-3 ${
                                  isSelected 
                                    ? 'border-brand-teal bg-brand-teal/5 ring-1 ring-brand-teal shadow-xs' 
                                    : 'border-slate-200/80 hover:border-brand-sage bg-slate-50/50'
                                }`}
                              >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[11px] shrink-0 ${
                                  isSelected ? 'bg-brand-teal text-white shadow-xs' : 'bg-slate-200 text-slate-600'
                                }`}>
                                  {doc.name.split(' ')[1][0]}
                                </div>
                                <div className="min-w-0">
                                  <strong className="block text-slate-800 text-[11px] font-bold leading-tight">{doc.name}</strong>
                                  <span className="block text-[9px] text-slate-400 truncate mt-0.5">{doc.title}</span>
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
                            { id: 'In-Person', label: 'In-Person Consultation', detail: 'Zone-II, M P Nagar Clinic, Bhopal', icon: MapPin, disabled: false },
                            { id: 'Video Consultation', label: 'Video Consultation', detail: 'TMC Encrypted Video Call', icon: Video, disabled: SERVICES_LIST.find(s => s.id === bookingServiceId)?.modes.includes('In-Person Only') || bookingIsPackage }
                          ].map((mode) => {
                            const isSelected = bookingType === mode.id;
                            const IconComp = mode.icon;
                            
                            return (
                              <button
                                key={mode.id}
                                type="button"
                                disabled={mode.disabled}
                                onClick={() => setBookingType(mode.id)}
                                className={`w-full p-3 rounded-2xl border text-left transition-all hover:scale-[1.01] active:scale-[0.99] flex items-start gap-3 ${
                                  mode.disabled
                                    ? 'opacity-40 cursor-not-allowed bg-slate-100 border-slate-200'
                                    : isSelected
                                      ? 'border-brand-teal bg-brand-teal/5 ring-1 ring-brand-teal shadow-xs cursor-pointer'
                                      : 'border-slate-200/80 hover:border-brand-sage bg-slate-50/50 cursor-pointer'
                                }`}
                              >
                                <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                                  mode.disabled ? 'bg-slate-200 text-slate-400' : isSelected ? 'bg-brand-teal text-white' : 'bg-slate-100 text-slate-500'
                                }`}>
                                  <IconComp className="w-3.5 h-3.5" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <strong className="block text-brand-teal text-[11px] font-bold leading-tight">{mode.label}</strong>
                                  <span className="block text-[9px] text-slate-400 truncate mt-0.5">{mode.detail}</span>
                                  {mode.disabled && <span className="block text-[8px] text-rose-500 font-mono mt-0.5 font-bold uppercase">Unavailable for this service</span>}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: Interactive Date & Slot Selection */}
                {bookingStep === 2 && (
                  <motion.div
                    key={2}
                    custom={bookingDirection}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="space-y-4 w-full"
                  >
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
                      <label className="block text-slate-700 font-bold mb-2 uppercase tracking-wide text-[9px]">Available Time Slots</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {availableTimeSlotsList.filter(s => s.active).map((slot) => {
                          const isSelected = bookingTime === slot.time || bookingTime.split(' - ')[0] === slot.time;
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
                  </motion.div>
                )}

                {/* STEP 3: Patient Contact Registration */}
                {bookingStep === 3 && (
                  <motion.div
                    key={3}
                    custom={bookingDirection}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="space-y-4 w-full"
                  >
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
                  </motion.div>
                )}

                {/* STEP 4: Specialized Clinical Screening Intake */}
                {bookingStep === 4 && (
                  <motion.div
                    key={4}
                    custom={bookingDirection}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="space-y-4 w-full"
                  >
                    <div className="bg-amber-50 border border-brand-gold/20 p-3.5 rounded-2xl">
                      <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider block font-mono mb-1">Pre-Screening: {bookingClinicCategory}</span>
                      <p className="text-[10px] text-slate-600 leading-normal">
                        Please answer these brief clinical screening indicators. This allows our senior psychologists to prepare standard ERP hierarchies or cognitive assessments beforehand.
                      </p>
                    </div>

                    {INTAKE_QUESTIONS[getMappedIntakeCategory(bookingClinicCategory)]?.map((qObj, index) => (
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
                  </motion.div>
                )}

                {/* STEP 5: Confidentiality Review & Submit */}
                {bookingStep === 5 && (
                  <motion.div
                    key={5}
                    custom={bookingDirection}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="space-y-4 w-full"
                  >
                    <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl space-y-2.5">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                        <strong className="text-emerald-800 text-xs font-serif-title uppercase tracking-wider">RCI & Clinical Standardized Intake</strong>
                      </div>
                      <p className="text-[10px] text-emerald-800 leading-relaxed">
                        By submitting this registration, you authorize The Mind Cushion (TMC Bhopal) to hold patient information securely in our encrypted EHR database. All diagnostics, counseling sessions, and psychological screening archives are fully confidential.
                      </p>
                    </div>

                    {bookingServiceId === 'iq-assessment' && (
                      <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl space-y-1">
                        <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block font-mono">⚠️ IQ Assessment Refund Notice</span>
                        <p className="text-[9.5px] text-amber-800 leading-relaxed">
                          The final fee depends on the type of IQ assessment, patient's age, referral purpose, and standardized test selected (varies ₹1,500 to ₹5,000). If the online payment exceeds the final assessment cost, the remaining amount will be refunded to the original payment method instantly.
                        </p>
                      </div>
                    )}

                    {(bookingServiceId === 'corporate-wellness' || bookingClinicCategory.toLowerCase().includes('corporate')) && (
                      <div className="bg-brand-teal/5 border border-brand-teal/15 p-3.5 rounded-xl space-y-1">
                        <span className="text-[10px] font-bold text-brand-teal uppercase tracking-wider block font-mono">💼 Corporate Proposal Request</span>
                        <p className="text-[9.5px] text-brand-teal leading-relaxed">
                          No immediate payment is required. Confirming below will dispatch a structured request to our Executive Care Panel, who will prepare and deliver a comprehensive proposal based on your scope of engagement.
                        </p>
                      </div>
                    )}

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
                  </motion.div>
                )}

                {/* STEP 6: Secure Payment & Booking Confirmation */}
                {bookingStep === 6 && (
                  <motion.div
                    key={6}
                    custom={bookingDirection}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="space-y-4 w-full"
                  >
                    {bookingPaymentSuccess ? (
                      <div className="text-center py-6 space-y-4">
                        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 border-2 border-emerald-300 animate-bounce">
                          <CheckCircle2 className="w-10 h-10" />
                        </div>
                        <div className="space-y-1.5">
                          <span className="text-[10px] uppercase font-bold text-brand-gold tracking-widest font-mono">Clinical Protocol Active</span>
                          <h4 className="font-serif-title text-2xl font-bold text-brand-teal">Appointment Confirmed!</h4>
                          <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                            Payment processed successfully. Your session slot has been officially secured in the TMC Central EHR Queue.
                          </p>
                        </div>
                        <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-2xl max-w-md mx-auto text-left space-y-2 text-[11px] text-slate-600">
                          <div className="flex justify-between border-b border-slate-100 pb-1.5">
                            <span className="text-slate-400">Patient:</span>
                            <span className="font-semibold text-slate-800">{bookingName}</span>
                          </div>
                          <div className="flex justify-between border-b border-slate-100 pb-1.5">
                            <span className="text-slate-400">Clinical Program:</span>
                            <span className="font-semibold text-slate-800">{bookingClinicCategory}</span>
                          </div>
                          <div className="flex justify-between border-b border-slate-100 pb-1.5">
                            <span className="text-slate-400">Schedule Slot:</span>
                            <span className="font-semibold text-brand-gold">{bookingDate} • {bookingTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Session Mode:</span>
                            <span className="font-semibold text-slate-800">{bookingType}</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-400 italic">
                          A standardized confirmation slip, clinician link, and receipt have been loaded into your Patient Portal.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="bg-brand-teal/5 border border-brand-teal/15 p-4 rounded-2xl space-y-1">
                          <span className="text-[10px] font-bold text-brand-teal uppercase tracking-wider block font-mono">Slot Tentatively Held</span>
                          <p className="text-[10px] text-slate-600 leading-relaxed">
                            Your desired timeslot is reserved for the next 10 minutes. Clinical confirmation is strictly given only after successful session authorization fee payment.
                          </p>
                        </div>

                        <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3">
                          <h4 className="font-bold text-slate-700 uppercase tracking-wide text-[9px]">Session Bill Summary</h4>
                          <div className="flex justify-between items-center text-xs">
                            <div>
                              <span className="text-slate-500 font-semibold uppercase font-sans text-[10px] block">{bookingClinicCategory}</span>
                              <span className="text-slate-400 text-[10px]">{bookingDate} @ {bookingTime}</span>
                            </div>
                            <strong className="text-brand-teal font-extrabold text-base">
                              {(() => {
                                const svc = SERVICES_LIST.find(s => s.id === bookingServiceId);
                                const pkg = PREMIUM_PACKAGES.find(p => p.id === bookingServiceId);
                                return svc?.priceFormatted || pkg?.priceFormatted || '₹3,000 / Session';
                              })()}
                            </strong>
                          </div>
                        </div>

                        <div className="space-y-4 bg-gradient-to-br from-brand-cream/45 to-white border border-brand-sage/20 rounded-2xl p-4 shadow-sm text-center">
                          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-mono block">Express Checkout Gateway</span>
                          
                          <div className="flex justify-center pt-1">
                            <div className="w-full max-w-xs h-[48px] overflow-hidden rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-sm hover:shadow-md border border-brand-sage/20 bg-slate-100 flex items-center justify-center">
                              <GooglePayButton
                                environment="TEST"
                                buttonColor="black"
                                buttonType="pay"
                                buttonSizeMode="fill"
                                style={{ width: '100%', height: '48px' }}
                                className="w-full h-full cursor-pointer"
                                paymentRequest={{
                                  apiVersion: 2,
                                  apiVersionMinor: 0,
                                  allowedPaymentMethods: [
                                    {
                                      type: 'CARD',
                                      parameters: {
                                        allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
                                        allowedCardNetworks: ['AMEX', 'DISCOVER', 'MASTERCARD', 'VISA'],
                                      },
                                      tokenizationSpecification: {
                                        type: 'PAYMENT_GATEWAY',
                                        parameters: {
                                          gateway: 'example',
                                          gatewayMerchantId: 'exampleGatewayMerchantId',
                                        },
                                      },
                                    },
                                  ],
                                  merchantInfo: {
                                    merchantId: '12345678901234567890',
                                    merchantName: 'TMC Bhopal',
                                  },
                                  transactionInfo: {
                                    totalPriceStatus: 'FINAL',
                                    totalPriceLabel: 'Total',
                                    totalPrice: (() => {
                                      const svc = SERVICES_LIST.find(s => s.id === bookingServiceId);
                                      const pkg = PREMIUM_PACKAGES.find(p => p.id === bookingServiceId);
                                      const price = svc?.startingPrice || pkg?.price || 3000;
                                      return price.toFixed(2);
                                    })(),
                                    currencyCode: 'INR',
                                    countryCode: 'IN',
                                  },
                                }}
                                onLoadPaymentData={() => {
                                  const txnId = 'gpay-txn-' + Math.random().toString(36).substring(2, 11).toUpperCase();
                                  if (lastCreatedAppointmentId) {
                                    // Set up full payment confirmation
                                    const appointments = JSON.parse(localStorage.getItem('tmc_appointments') || '[]');
                                    const updated = appointments.map((a: any) => {
                                      if (a.id === lastCreatedAppointmentId) {
                                        return {
                                          ...a,
                                          paymentStatus: 'Paid',
                                          paymentId: txnId,
                                          status: 'Confirmed'
                                        };
                                      }
                                      return a;
                                    });
                                    localStorage.setItem('tmc_appointments', JSON.stringify(updated));
                                    window.dispatchEvent(new Event('tmc_appointments_updated'));
                                  }
                                  setBookingPaymentSuccess(true);
                                }}
                              />
                            </div>
                          </div>

                          <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400 font-mono">
                            <ShieldCheck className="w-4 h-4 text-brand-gold shrink-0" />
                            <span>Fully Secured SSL Encrypted Authorization</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Actions / Footer Buttons */}
            <div className="flex justify-between items-center border-t border-brand-sage/20 pt-4 mt-6">
              {bookingStep === 6 ? (
                bookingPaymentSuccess ? (
                  <>
                    <div />
                    <button
                      type="button"
                      onClick={() => {
                        // Reset booking modal completely
                        setBookingName('');
                        setBookingEmail('');
                        setBookingPhone('');
                        setBookingSymptoms('');
                        setBookingStep(1);
                        setBookingClinicCategory('Psychotherapy');
                        setBookingIntakeAnswers({});
                        setBookingServiceId(null);
                        setBookingIsPackage(false);
                        setLastCreatedAppointmentId(null);
                        setBookingPaymentSuccess(false);
                        setIsBookingModalOpen(false);
                        setCurrentView('patient');
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-6 rounded-xl font-extrabold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 text-[11px] shadow-md"
                    >
                      Enter Patient Portal <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        alert("Your appointment slot has been registered tentatively. Please process the payment in the Patient Portal at your earliest convenience to secure and confirm your slot.");
                        // Reset booking modal completely
                        setBookingName('');
                        setBookingEmail('');
                        setBookingPhone('');
                        setBookingSymptoms('');
                        setBookingStep(1);
                        setBookingClinicCategory('Psychotherapy');
                        setBookingIntakeAnswers({});
                        setBookingServiceId(null);
                        setBookingIsPackage(false);
                        setLastCreatedAppointmentId(null);
                        setBookingPaymentSuccess(false);
                        setIsBookingModalOpen(false);
                        setCurrentView('patient');
                      }}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 px-4 rounded-xl font-bold uppercase tracking-wider flex items-center gap-1 transition-all text-[10px] cursor-pointer"
                    >
                      Pay Later in Portal
                    </button>
                    <div className="text-[10px] text-slate-400 font-mono italic">
                      Locked Slot Reserved
                    </div>
                  </>
                )
              ) : (
                <>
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
                        <>Processing Request...</>
                      ) : (
                        (bookingServiceId === 'corporate-wellness' || bookingClinicCategory.toLowerCase().includes('corporate')) ? (
                          <>
                            Request Corporate Proposal <ArrowRight className="w-4 h-4 text-brand-gold shrink-0" />
                          </>
                        ) : (
                          <>
                            Confirm Booking & Proceed to Pay <ArrowRight className="w-4 h-4 text-brand-gold shrink-0" />
                          </>
                        )
                      )}
                    </button>
                  )}
                </>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
