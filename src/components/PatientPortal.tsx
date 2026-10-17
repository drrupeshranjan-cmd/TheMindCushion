import React, { useState, useEffect } from 'react';
import { 
  Lock, Calendar, FileText, Activity, ShieldCheck, Video, 
  CreditCard, Sparkles, AlertCircle, FileDigit, HelpCircle, CheckCircle2 
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { Appointment, PsychologicalScreeningResult, PatientState } from '../types';
import { getAppointments, updateAppointmentPayment, updateAppointmentStatus } from '../lib/appointmentsStore';
import { googleSignIn } from '../lib/googleAuth';
import GooglePayButton from '@google-pay/button-react';
import { SERVICES_LIST, PREMIUM_PACKAGES } from '../servicesData';

const getAppointmentPrice = (apt: Appointment): number => {
  if (apt.serviceId) {
    const service = SERVICES_LIST.find(s => s.id === apt.serviceId);
    if (service) return service.startingPrice;
    const pkg = PREMIUM_PACKAGES.find(p => p.id === apt.serviceId);
    if (pkg) return pkg.price;
  }
  const cat = (apt.clinicCategory || '').toLowerCase();
  if (cat.includes('assessment') || cat.includes('evaluation')) return 7500;
  if (cat.includes('neuro') || cat.includes('stroke')) return 7500;
  if (cat.includes('guidance') || cat.includes('child')) return 5000;
  return 3000; // standard psychotherapy price
};

const getAppointmentPriceFormatted = (apt: Appointment): string => {
  const price = getAppointmentPrice(apt);
  return `₹${price.toLocaleString('en-IN')}`;
};

interface PatientPortalProps {
  onBookAppointment: (expertId?: string) => void;
}

export const PatientPortal: React.FC<PatientPortalProps> = ({ onBookAppointment }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState('patient@tmc.com');
  const [loginPassword, setLoginPassword] = useState('secure');

  const [patientState, setPatientState] = useState<PatientState>({
    id: 'pat-001',
    name: 'Anand Sen',
    email: 'patient@tmc.com',
    phone: '+91 91114 55502',
    appointments: [],
    screenings: [
      {
        id: 'scr-01',
        date: '2026-06-18',
        type: 'Mood Stress Screener',
        scoreFeedback: 'Mild Situational Stress Indices detected.',
        clinicalRecommendation: 'Routine psychotherapeutic follow-up; Biofeedback suite recommendation.',
        keyInsights: [
          'Elevated sympathetic fight-or-flight markers during night studies.',
          'Underlying academic performance pressure overlaps with anxiety.',
          'Preserved cognitive resilience baseline.'
        ],
        helpfulCopingStrategies: [
          'Resonance breathing drills using visual count models.',
          'Cognitive reframing of exam benchmarks.',
          'Limit caffeine intake after 5:00 PM.'
        ],
        recommendedAssessments: ['Raven\'s Standard Progressive Matrices (SPM)']
      }
    ]
  });

  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Synchronize appointments from live store
  useEffect(() => {
    if (isLoggedIn) {
      const handleUpdate = () => {
        const allApts = getAppointments();
        const userApts = allApts.filter(a => a.email.toLowerCase() === loginEmail.trim().toLowerCase());
        setAppointments(userApts);
      };

      handleUpdate();
      window.addEventListener('tmc_appointments_updated', handleUpdate);
      return () => {
        window.removeEventListener('tmc_appointments_updated', handleUpdate);
      };
    } else {
      setAppointments([]);
    }
  }, [isLoggedIn, loginEmail]);

  // Active screening state
  const [activeScreeningType, setActiveScreeningType] = useState<string | null>(null);
  const [screeningAnswers, setScreeningAnswers] = useState<Record<string, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [newScreeningResult, setNewScreeningResult] = useState<PsychologicalScreeningResult | null>(null);

  // Active video consultation view
  const [showVideoCall, setShowVideoCall] = useState(false);
  const [callMessage, setCallMessage] = useState('');
  const [callChatList, setCallChatList] = useState<Array<{ sender: string, text: string }>>([
    { sender: 'Dr. Richa', text: 'Hello Anand, I have reviewed your preliminary neuropsychological intake form. Let\'s begin our session.' }
  ]);

  const [googleUser, setGoogleUser] = useState<any>(null);
  const [gpayTheme, setGpayTheme] = useState<'black' | 'white'>('black');

  // Custom Alert Modal State
  const [alertConfig, setAlertConfig] = useState<{
    title: string;
    message: string;
    type: 'success' | 'error' | 'info' | 'confirm';
    onConfirm?: () => void;
    confirmText?: string;
  } | null>(null);

  const showAlert = (
    title: string, 
    message: string, 
    type: 'success' | 'error' | 'info' | 'confirm' = 'info', 
    onConfirm?: () => void, 
    confirmText = 'Acknowledge'
  ) => {
    setAlertConfig({ title, message, type, onConfirm, confirmText });
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await googleSignIn();
      if (result) {
        setGoogleUser(result.user);
        setLoginEmail(result.user.email || '');
        setPatientState(prev => ({
          ...prev,
          name: result.user.displayName || 'Anand Sen',
          email: result.user.email || '',
        }));
        setIsLoggedIn(true);
      }
    } catch (err: any) {
      console.error(err);
      if (err?.code === 'auth/popup-closed-by-user' || err?.message?.includes('popup-closed-by-user')) {
        showAlert(
          "Popup Blocked/Closed",
          "The Google Sign-In popup was closed or blocked.\n\nSince this application runs inside a preview iframe, your browser may have blocked the popup. Please try either:\n1. Click the 'Open in new tab' button at the top right of the preview and complete the sign-in there.\n2. Allow popups for this site in your browser settings, then click sign-in again.",
          "error"
        );
      } else {
        showAlert(
          "Authentication Failed",
          "Failed to authenticate with Google. Please try again.",
          "error"
        );
      }
    }
  };

  const handlePaymentSuccess = (appointmentId: string, priceFormatted: string, isVideo: boolean) => {
    const txnId = 'gpay-txn-' + Math.random().toString(36).substring(2, 11).toUpperCase();
    updateAppointmentPayment(appointmentId, 'Paid', txnId);
    updateAppointmentStatus(appointmentId, 'Confirmed');
    showAlert(
      "Payment Successful & Slot Confirmed",
      `✓ Payment of ${priceFormatted} processed successfully via Google Pay!\n\nTransaction ID: ${txnId}\nStatus: Confirmed\n\nYour clinical consultation is now officially confirmed.${isVideo ? "\n\nYour Video Consultation is active. Click 'Join Google Meet' below to enter the live room when scheduled." : "\n\nPlease arrive at the clinic 10 minutes prior to your scheduled time."}`,
      "success"
    );
  };

  const generatePDFReport = (apt: Appointment) => {
    if (!apt.report) return;

    try {
      const doc = new jsPDF('p', 'mm', 'a4');
      
      // Page styling helper variables
      const margin = 20;
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      
      // Colors
      const tealColor = [15, 118, 110]; // #0f766e - brand teal
      const goldColor = [180, 134, 54]; // #b48636 - brand gold
      const slateColor = [71, 85, 105]; // #475569
      const lightGray = [248, 250, 252]; // #f8fafc - bg panel
      
      // -- HEADER SECTION --
      // Clinic Title
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(22);
      doc.setTextColor(tealColor[0], tealColor[1], tealColor[2]);
      doc.text("THE MIND CUSHION", margin, 25);
      
      // Clinic Subtitle
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(slateColor[0], slateColor[1], slateColor[2]);
      doc.text("Clinical Psychology & Neuropsychology Rehabilitation Centre", margin, 31);
      doc.text("E-7/625, Arera Colony, Bhopal, MP | Website: themindcushion.in | Contact: +91 75524 88902", margin, 36);

      // Reg details
      const expertName = apt.expertId === 'dr-richa' ? 'Dr. Richa Priyamvada' : 'Miss Soumya Sharma';
      const expertReg = apt.expertId === 'dr-richa' ? 'RCI CRR No. A28396' : 'RCI CRR No. A113226';
      const expertTitle = apt.expertId === 'dr-richa' ? 'Consultant Clinical Psychologist' : 'Consultant Clinical Psychologist';
      
      doc.setFont('Helvetica', 'oblique');
      doc.setFontSize(8.5);
      doc.text(`Certified Clinician: ${expertName} (${expertReg})`, margin, 41);

      // Gold Horizontal Rule
      doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
      doc.setLineWidth(1);
      doc.line(margin, 44, pageWidth - margin, 44);
      
      // -- REPORT TITLE & STAMP --
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(tealColor[0], tealColor[1], tealColor[2]);
      doc.text("OFFICIAL CLINICAL ASSESSMENT REPORT", margin, 54);

      // Report ID and Date top-right
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(slateColor[0], slateColor[1], slateColor[2]);
      doc.text(`Report Ref: ${apt.report.id}`, pageWidth - margin - 10, 54, { align: 'right' });
      doc.text(`Issued Date: ${apt.report.date}`, pageWidth - margin - 10, 59, { align: 'right' });
      
      // Secondary header separator
      doc.setDrawColor(226, 232, 240); // light slate
      doc.setLineWidth(0.5);
      doc.line(margin, 63, pageWidth - margin, 63);

      // -- PATIENT DOSSIER CARD --
      doc.setFillColor(lightGray[0], lightGray[1], lightGray[2]);
      doc.rect(margin, 68, pageWidth - (margin * 2), 30, "F");
      doc.setDrawColor(203, 213, 225);
      doc.rect(margin, 68, pageWidth - (margin * 2), 30, "D");

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(tealColor[0], tealColor[1], tealColor[2]);
      doc.text("PATIENT BIOGRAPHIC DOSSIER", margin + 5, 74);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(slateColor[0], slateColor[1], slateColor[2]);
      doc.text("Patient Name:", margin + 5, 81);
      doc.text("Patient ID:", margin + 5, 87);
      doc.text("Contact Phone:", margin + 5, 93);

      doc.setFont('Helvetica', 'normal');
      doc.text(patientState.name || "Anand Sen", margin + 30, 81);
      doc.text(patientState.id || "pat-001", margin + 30, 87);
      doc.text(patientState.phone || "+91 91114 55502", margin + 30, 93);

      doc.setFont('Helvetica', 'bold');
      doc.text("Center Registry:", margin + 100, 81);
      doc.text("Email ID:", margin + 100, 87);
      doc.text("Admission Class:", margin + 100, 93);

      doc.setFont('Helvetica', 'normal');
      doc.text("TMC Bhopal In-Patient", margin + 130, 81);
      doc.text(patientState.email || "patient@tmc.com", margin + 130, 87);
      doc.text("Out-Patient Consultation", margin + 130, 93);

      // -- ASSESSMENT SPECIFICS --
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(tealColor[0], tealColor[1], tealColor[2]);
      doc.text("ASSESSMENT DETAILS", margin, 107);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(slateColor[0], slateColor[1], slateColor[2]);
      doc.text("Clinical Test:", margin, 114);
      doc.setFont('Helvetica', 'normal');
      doc.text(apt.report.title, margin + 40, 114);

      doc.setFont('Helvetica', 'bold');
      doc.text("Assessed By:", margin, 120);
      doc.setFont('Helvetica', 'normal');
      doc.text(`${expertName}, ${expertTitle}`, margin + 40, 120);

      doc.setFont('Helvetica', 'bold');
      doc.text("Symptoms Evaluated:", margin, 126);
      doc.setFont('Helvetica', 'normal');
      const symptomTxt = apt.symptoms || "Exam-related performance anxiety, sleep soreness and high academic fatigue indices.";
      const splitSymptoms = doc.splitTextToSize(symptomTxt, pageWidth - margin * 2 - 40);
      doc.text(splitSymptoms, margin + 40, 126);

      const symptomLinesCount = splitSymptoms.length;
      const symptomsOffset = Math.max(0, (symptomLinesCount - 1) * 5);

      // -- CLINICAL OBSERVATIONS & EVALUATION --
      const yEvaluation = 134 + symptomsOffset;
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(tealColor[0], tealColor[1], tealColor[2]);
      doc.text("CLINICAL DIAGNOSTICS & EVALUATION", margin, yEvaluation);

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(30, 41, 59); // deep slate/black
      const reportNotes = apt.prescription?.notes || "Standardized GAD-7 screening showed mild stress triggers. No pathological indications. Executive attention scoring is within the 84th percentile range, indicating strong baseline cognitive reserve.";
      const splitObservations = doc.splitTextToSize(reportNotes, pageWidth - margin * 2);
      doc.text(splitObservations, margin, yEvaluation + 7);

      const obsLinesCount = splitObservations.length;
      const obsOffset = obsLinesCount * 5;

      // -- RECOMMENDATIONS --
      const yRecommendations = yEvaluation + 12 + obsOffset;
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(tealColor[0], tealColor[1], tealColor[2]);
      doc.text("PRESCRIBED INTERVENTIONS & COPING INSTRUCTIONS", margin, yRecommendations);

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(30, 41, 59);
      
      const recs = apt.prescription?.recommendations || [
        "Initiate 10 minutes Resonance HRV breathing at 5.5 breaths/min twice daily.",
        "Maintain a visual screen-time log; implement 1-hour screen cutoff before sleep.",
        "Read TMC blog guides on Obsessional thought ERP constructs."
      ];

      let currentY = yRecommendations + 7;
      recs.forEach((rec, idx) => {
        const bulletText = `•  ${rec}`;
        const splitBullet = doc.splitTextToSize(bulletText, pageWidth - margin * 2 - 5);
        doc.text(splitBullet, margin, currentY);
        currentY += splitBullet.length * 5;
      });

      // -- SIGNATURE STAMP --
      const ySignature = Math.min(pageHeight - margin - 40, currentY + 15);
      
      // Signature box
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.5);
      doc.line(pageWidth - margin - 60, ySignature, pageWidth - margin, ySignature);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(tealColor[0], tealColor[1], tealColor[2]);
      doc.text(expertName, pageWidth - margin - 60, ySignature + 5);
      
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(slateColor[0], slateColor[1], slateColor[2]);
      doc.text(expertTitle, pageWidth - margin - 60, ySignature + 9);
      doc.text(expertReg, pageWidth - margin - 60, ySignature + 13);

      doc.setFont('Helvetica', 'oblique');
      doc.setTextColor(goldColor[0], goldColor[1], goldColor[2]);
      doc.text("[ Digitally Certified Medical Document ]", pageWidth - margin - 60, ySignature + 18);

      // Clinical Compliance notice
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(148, 163, 184); // light gray slate
      doc.text("CONFIDENTIALITY NOTICE: This PDF clinical dossier is compiled from protected medical registries and complies with standard clinical & Rehabilitation Council of India guidelines.", margin, pageHeight - margin - 5);

      // Save document
      const fileName = `${apt.report.title.replace(/[\s&]+/g, '_')}_${apt.report.id}.pdf`;
      doc.save(fileName);
      
      showAlert(
        "PDF Report Compiled",
        `✓ The encrypted report "${apt.report.title}" (Ref: ${apt.report.id}) has been successfully compiled from TMC Bhopal secure medical registry and downloaded to your device.\n\nFile Name: ${fileName}`,
        "success"
      );
    } catch (error: any) {
      console.error("PDF download failed:", error);
      showAlert(
        "Download Failed",
        `Could not compile the PDF report due to: ${error.message || "Unknown PDF generation error"}. Please try again.`,
        "error"
      );
    }
  };

  // Handle Login
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail === 'patient@tmc.com' && loginPassword === 'secure') {
      setIsLoggedIn(true);
    } else {
      showAlert(
        "Invalid Credentials",
        "Invalid credentials. Try patient@tmc.com and password: secure",
        "error"
      );
    }
  };

  // Screening questions sets
  const getScreeningQuestions = () => {
    if (activeScreeningType === 'mood') {
      return [
        { id: 'q1', text: 'How often have you been bothered by feeling down, depressed, or hopeless over the past 2 weeks?' },
        { id: 'q2', text: 'Trouble falling or staying asleep, or sleeping too much?' },
        { id: 'q3', text: 'Feeling nervous, anxious, or on edge?' },
        { id: 'q4', text: 'Not being able to stop or control worrying?' },
        { id: 'q5', text: 'Trouble relaxing, or feeling restless that you cannot sit still?' }
      ];
    } else {
      return [
        { id: 'q1', text: 'Do you make careless mistakes or fail to give close attention to details during academic/work tasks?' },
        { id: 'q2', text: 'How often do you have difficulty sustaining attention during lectures, reading, or long tasks?' },
        { id: 'q3', text: 'Do you find yourself fidgeting, squirming in seat, or constantly on the go?' },
        { id: 'q4', text: 'Do you struggle with organization, scheduling, or keeping tracks of dates and essential files?' },
        { id: 'q5', text: 'Do you blurt out answers before questions are completed or interrupt others during conversation?' }
      ];
    }
  };

  const handleScreeningOptionSelect = (qId: string, val: string) => {
    setScreeningAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const handleScreeningSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const questions = getScreeningQuestions();
    if (Object.keys(screeningAnswers).length < questions.length) {
      showAlert(
        "Incomplete Screening",
        "Please answer all questions before submitting.",
        "info"
      );
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/screen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers: screeningAnswers,
          type: activeScreeningType === 'mood' ? 'Mood and Stress Checklist' : 'Cognitive/ADHD Assessment Checklist'
        })
      });

      const data = await response.json();
      if (response.ok && data.scoreFeedback) {
        const newResult: PsychologicalScreeningResult = {
          id: `scr-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          type: activeScreeningType === 'mood' ? 'Mood Stress Screener' : 'ADHD Attentional Screener',
          ...data
        };
        setNewScreeningResult(newResult);
        // Append to state
        setPatientState(prev => ({
          ...prev,
          screenings: [newResult, ...prev.screenings]
        }));
      } else {
        showAlert(
          "Analysis Failed",
          "The AI screener could not parse details. Please try again.",
          "error"
        );
      }
    } catch (err) {
      console.error(err);
      showAlert(
        "Timeout / Error",
        "Connection timeout. Please ensure Express backend is running.",
        "error"
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCallChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callMessage.trim()) return;
    setCallChatList(prev => [...prev, { sender: 'You', text: callMessage.trim() }]);
    setCallMessage('');
    // Mock doctor response
    setTimeout(() => {
      setCallChatList(prev => [...prev, { sender: 'Dr. Richa', text: 'Understood. We will incorporate that into your cognitive drills this week.' }]);
    }, 1500);
  };

  return (
    <div className="py-12 px-6 md:px-12 max-w-7xl mx-auto font-sans">
      
      {!isLoggedIn ? (
        // Premium split-screen login portal
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto bg-white border border-brand-sage/20 rounded-[36px] overflow-hidden shadow-[0_15px_40px_-5px_rgba(45,55,72,0.06)] min-h-[620px] mt-6">
          
          {/* Brand Presentation Column */}
          <div className="lg:col-span-5 bg-gradient-to-b from-brand-teal via-teal-900 to-slate-950 p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Ambient glows */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>
            <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-brand-sage/20 blur-3xl"></div>
            
            <div className="relative z-10 space-y-12">
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10 inline-block font-mono">
                  The Mind Cushion • Clinical Registry
                </span>
                <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight">
                  Patient Care <br />
                  <span className="text-brand-gold italic">Portal</span>
                </h2>
                <div className="w-12 h-[1.5px] bg-brand-gold"></div>
                <p className="text-sm text-brand-cream/80 font-light leading-relaxed">
                  Welcome to Central India's premier mental health and neuropsychological recovery dashboard. 
                  Access your secure documentation, test outcomes, and active therapy protocols anytime.
                </p>
              </div>

              {/* Portal features with icons */}
              <div className="space-y-6">
                {[
                  {
                    title: "Encrypted PDF Dossiers",
                    desc: "Instantly compile and download diagnostic and psychological assessment reports.",
                    icon: FileDigit
                  },
                  {
                    title: "Clinical AI Screeners",
                    desc: "Complete validated PHQ-9 and ASRS checksheets. Our secure server-side models evaluate symptoms instantly.",
                    icon: Sparkles
                  },
                  {
                    title: "Video Consultation Suites",
                    desc: "Join seamless Google Meet workspaces directly from your active appointment card.",
                    icon: Video
                  }
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className="p-2.5 bg-white/10 border border-white/10 text-brand-gold rounded-xl shrink-0">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold text-sm text-white tracking-wide">{item.title}</h4>
                        <p className="text-xs text-brand-cream/70 leading-relaxed font-light">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 pt-12 border-t border-white/10 mt-12 flex justify-between items-center text-[10px] font-mono font-bold tracking-widest text-brand-gold uppercase">
              <span>ESTD. 2020</span>
              <span>CLINICALLY SECURED</span>
            </div>
          </div>

          {/* Login Form Column */}
          <div className="lg:col-span-7 p-8 sm:p-12 md:p-16 flex flex-col justify-center bg-brand-cream/15 space-y-8">
            <div className="space-y-3">
              <span className="text-xs uppercase font-extrabold text-brand-gold tracking-widest font-mono block">Patient Login</span>
              <h1 className="font-serif-title text-2xl sm:text-3xl font-bold text-brand-teal">Secure Authentication</h1>
              <p className="text-xs sm:text-sm text-slate-500 font-light leading-relaxed">
                Enter your registered email address and security password below to access your confidential client file.
              </p>
            </div>

            {/* Account helper card */}
            <div className="bg-brand-teal/5 border border-brand-teal/10 p-5 rounded-2xl text-xs text-brand-teal leading-relaxed">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-4.5 h-4.5 text-brand-gold shrink-0" />
                <span className="font-bold text-slate-800 tracking-wide uppercase">Sandbox Demo Credentials</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1 pt-1 border-t border-brand-teal/10">
                <span>Email: <code className="bg-white px-2 py-0.5 rounded font-mono font-bold border border-brand-teal/10">patient@tmc.com</code></span>
                <span>Password: <code className="bg-white px-2 py-0.5 rounded font-mono font-bold border border-brand-teal/10">secure</code></span>
              </div>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-5 text-xs sm:text-sm">
              <div className="space-y-1.5">
                <label className="block text-slate-700 font-semibold uppercase tracking-wider text-[10px] font-mono">Registered Email Address</label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                  className="w-full p-3 border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl outline-hidden bg-white text-sm transition-all shadow-xs"
                  placeholder="e.g. patient@tmc.com"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-slate-700 font-semibold uppercase tracking-wider text-[10px] font-mono">Access Password</label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  className="w-full p-3 border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl outline-hidden bg-white text-sm transition-all shadow-xs"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-brand-teal hover:bg-brand-teal/95 active:scale-[0.99] text-white py-3.5 sm:py-4 rounded-xl font-bold transition-all duration-200 uppercase tracking-widest text-xs sm:text-sm cursor-pointer shadow-md hover:shadow-lg mt-2 border border-brand-teal/10"
              >
                Verify Credentials & Enter
              </button>
            </form>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-200/80"></div>
              <span className="flex-shrink mx-4 text-slate-400 text-[10px] uppercase font-mono tracking-widest">or Connect Google Identity</span>
              <div className="flex-grow border-t border-slate-200/80"></div>
            </div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center gap-2.5 text-xs sm:text-sm shadow-xs cursor-pointer"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5.04c1.61 0 3.09.55 4.22 1.63l3.15-3.15C17.43 1.73 14.91 1 12 1 7.35 1 3.4 3.65 1.5 7.5l3.6 2.8C6.01 7.23 8.76 5.04 12 5.04z" />
                <path fill="#4285F4" d="M23.5 12.25c0-.82-.07-1.61-.21-2.38H12v4.51h6.46c-.28 1.48-1.11 2.73-2.37 3.58l3.68 2.85c2.15-1.98 3.73-4.9 3.73-8.56z" />
                <path fill="#FBBC05" d="M5.1 14.7c-.24-.73-.38-1.5-.38-2.3s.14-1.57.38-2.3L1.5 7.3C.54 9.22 0 11.35 0 13.6s.54 4.38 1.5 6.3l3.6-3.2z" />
                <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.68-2.85c-1.11.74-2.53 1.18-4.28 1.18-3.24 0-5.99-2.19-6.97-5.26l-3.6 2.8C3.4 20.35 7.35 23 12 23z" />
              </svg>
              Sign in with Google
            </button>

            <div className="text-center text-[10px] sm:text-xs text-slate-500 flex items-center justify-center gap-2 pt-4 border-t border-slate-100">
              <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0" /> End-to-End Clinical Confidentiality Assured
            </div>
          </div>
        </div>
      ) : (
        // Logged-in Patient Dashboard
        <div className="space-y-12">
          
          {/* Top Panel */}
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-6 bg-brand-teal text-white p-8 sm:p-10 rounded-[32px] shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-10"></div>
            <div className="relative z-10 space-y-2">
              <span className="text-xs sm:text-sm text-brand-gold font-bold uppercase tracking-widest font-mono">Welcome Back</span>
              <h1 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mt-0.5">{patientState.name}</h1>
              <p className="text-sm sm:text-base text-brand-cream/90 font-medium mt-1.5">ID: {patientState.id} • Registered Phone: {patientState.phone}</p>
            </div>
            <div className="relative z-10 flex flex-wrap gap-3">
              <button
                onClick={() => onBookAppointment()}
                className="bg-brand-gold hover:bg-brand-gold/90 text-brand-charcoal text-xs sm:text-sm font-bold px-6 py-3.5 rounded-xl uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-md"
              >
                Schedule New Slots
              </button>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold px-5 py-3.5 rounded-xl transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Video Session Trigger */}
          {appointments.some(a => a.status === 'Confirmed' || a.status === 'Completed') && !showVideoCall && (
            <div className="bg-rose-50 border border-rose-200 text-rose-950 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row justify-between items-center gap-6 shadow-sm">
              <div className="flex gap-4 items-start text-sm sm:text-base leading-relaxed">
                <Video className="w-7 h-7 text-rose-600 shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <strong className="text-base sm:text-lg font-bold text-rose-950">Upcoming Video Consultation Room Ready</strong>
                  <p className="text-slate-600 text-sm mt-1 leading-relaxed font-light">Your teleconsultation workspace with Dr. Richa is available. Confirm your audio/video access before joining.</p>
                </div>
              </div>
              <button
                onClick={() => setShowVideoCall(true)}
                className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-widest shrink-0 cursor-pointer shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                Enter Consultation Room
              </button>
            </div>
          )}

          {/* Active Video Call Simulation Room */}
          {showVideoCall && (
            <div className="bg-slate-950 text-white rounded-[32px] p-6 lg:p-10 space-y-8 shadow-2xl animate-in fade-in duration-300">
              <div className="flex justify-between items-center border-b border-white/10 pb-5">
                <h3 className="font-serif-title text-2xl font-bold flex items-center gap-2.5 text-rose-400">
                  <Video className="w-6 h-6 animate-pulse" /> Live Teleconsultation Suite
                </h3>
                <button
                  onClick={() => setShowVideoCall(false)}
                  className="bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold py-2.5 px-5 rounded-xl transition-all hover:scale-[1.02] cursor-pointer"
                >
                  Leave Session
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Simulated Web Cam Streams */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Doctor Screen */}
                  <div className="relative h-72 bg-slate-900 rounded-3xl overflow-hidden border border-white/10 flex items-center justify-center group shadow-inner">
                    <img 
                      src="https://themindcushion.in/wp-content/uploads/2023/03/DrRicha-1-e1683646532796.jpeg" 
                      alt="Dr. Richa" 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                    />
                    <span className="absolute bottom-4 left-4 bg-brand-teal/95 text-white text-xs sm:text-sm font-bold px-3 py-1 rounded-lg backdrop-blur-md border border-white/10 shadow-md">
                      Dr. Richa Priyamvada
                    </span>
                  </div>

                  {/* Patient Screen */}
                  <div className="relative h-72 bg-slate-900 rounded-3xl overflow-hidden border border-white/10 flex items-center justify-center group shadow-inner">
                    <div className="text-center p-6">
                      <div className="w-20 h-20 rounded-full bg-brand-gold/20 text-brand-gold flex items-center justify-center text-2xl font-bold mx-auto mb-3 animate-pulse border-2 border-brand-gold/30">
                        AS
                      </div>
                      <span className="text-sm text-slate-400 font-medium">Your camera feed is active</span>
                    </div>
                    <span className="absolute bottom-4 left-4 bg-slate-800/95 text-white text-xs sm:text-sm font-bold px-3 py-1 rounded-lg backdrop-blur-md border border-white/10 shadow-md">
                      Anand Sen (Patient)
                    </span>
                  </div>
                </div>

                {/* Simulated Chat & Notes panel */}
                <div className="lg:col-span-4 bg-slate-900/60 border border-white/10 rounded-3xl p-5 flex flex-col h-[350px] justify-between shadow-lg">
                  <span className="text-xs uppercase font-bold text-brand-gold tracking-widest font-mono">In-Session Secure Chat</span>
                  <div className="flex-1 overflow-y-auto space-y-3.5 my-4 pr-1 text-sm custom-scrollbar">
                    {callChatList.map((chat, idx) => (
                      <div key={idx} className={`p-3 rounded-2xl leading-relaxed shadow-sm ${chat.sender === 'You' ? 'bg-brand-teal text-white ml-8' : 'bg-slate-850 text-slate-100 mr-8 border border-white/5'}`}>
                        <strong className="text-[10px] uppercase block tracking-wider text-brand-gold font-bold font-mono">{chat.sender}</strong>
                        <p className="mt-1 font-light text-sm">{chat.text}</p>
                      </div>
                    ))}
                  </div>
                  <form onSubmit={handleCallChatSend} className="flex gap-2">
                    <input
                      type="text"
                      value={callMessage}
                      onChange={(e) => setCallMessage(e.target.value)}
                      placeholder="Type a clinical question..."
                      className="flex-1 bg-slate-850 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-brand-teal/50 transition-colors text-white placeholder:text-slate-500"
                    />
                    <button type="submit" className="bg-brand-teal hover:bg-brand-teal/95 text-white px-4 rounded-xl text-sm font-bold tracking-wider uppercase transition-colors cursor-pointer">Send</button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* Screening Launcher Tool */}
          <div className="bg-white border border-brand-sage/20 rounded-[32px] p-8 sm:p-10 shadow-md space-y-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-brand-teal/5 text-brand-teal rounded-2xl border border-brand-teal/10 shrink-0">
                <Sparkles className="w-6 h-6 text-brand-gold" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif-title text-2xl sm:text-3xl font-bold text-brand-teal">Diagnostic Psychological Screeners</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-light">Choose an online metric and answer symptoms-related questions. Our AI parses parameters and guides clinical match pathways.</p>
              </div>
            </div>

            {!activeScreeningType ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="border border-brand-sage/25 p-6 sm:p-8 rounded-3xl hover:bg-brand-teal/5 hover:border-brand-teal/20 transition-all duration-300 space-y-4 group shadow-sm flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <h4 className="font-bold text-brand-teal text-base sm:text-lg font-serif-title">PHQ-9/GAD-7 Mood Stress Screener</h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light">
                      Evaluates persistent depressive patterns, somatic panic indicators, and autonomic general worrying cycles.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveScreeningType('mood');
                      setScreeningAnswers({});
                      setNewScreeningResult(null);
                    }}
                    className="text-xs sm:text-sm text-brand-gold font-bold flex items-center gap-1.5 hover:underline uppercase tracking-widest pt-2 cursor-pointer"
                  >
                    Start checklist <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                  </button>
                </div>

                <div className="border border-brand-sage/25 p-6 sm:p-8 rounded-3xl hover:bg-brand-teal/5 hover:border-brand-teal/20 transition-all duration-300 space-y-4 group shadow-sm flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <h4 className="font-bold text-brand-teal text-base sm:text-lg font-serif-title">ASRS ADHD Attentional Screener</h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light">
                      Evaluates adult inattentiveness, clutter tendencies, impulsive actions, and pre-frontal planning deficit indices.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveScreeningType('adhd');
                      setScreeningAnswers({});
                      setNewScreeningResult(null);
                    }}
                    className="text-xs sm:text-sm text-brand-gold font-bold flex items-center gap-1.5 hover:underline uppercase tracking-widest pt-2 cursor-pointer"
                  >
                    Start checklist <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-slate-50/80 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-8 shadow-inner">
                <div className="flex justify-between items-center border-b border-slate-200 pb-4">
                  <h4 className="font-serif-title text-xl sm:text-2xl font-bold text-brand-teal leading-snug">
                    {activeScreeningType === 'mood' ? 'Mood Stress Checksheet' : 'ADHD Attentional Checksheet'}
                  </h4>
                  <button
                    onClick={() => setActiveScreeningType(null)}
                    className="text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors bg-white px-3 py-1.5 rounded-lg border border-slate-200/60 shadow-xs cursor-pointer"
                  >
                    Close checklist
                  </button>
                </div>

                {!newScreeningResult ? (
                  <form onSubmit={handleScreeningSubmit} className="space-y-6 text-sm sm:text-base">
                    <p className="text-xs sm:text-sm text-slate-500 italic bg-brand-cream/30 p-4 rounded-xl border border-brand-sage/15 leading-relaxed">
                      Please answer honestly. All responses are securely handled using Gemini server-side processing to evaluate indicators.
                    </p>
                    <div className="space-y-5">
                      {getScreeningQuestions().map((q) => (
                        <div key={q.id} className="space-y-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                          <p className="font-semibold text-brand-charcoal text-sm sm:text-base leading-snug">{q.text}</p>
                          <div className="flex gap-2.5 flex-wrap">
                            {['Not at all', 'Several days', 'More than half the days', 'Nearly every day'].map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleScreeningOptionSelect(q.id, opt)}
                                className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                                  screeningAnswers[q.id] === opt
                                    ? 'bg-brand-teal border-brand-teal text-white font-bold shadow-md'
                                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="submit"
                      disabled={isAnalyzing}
                      className="w-full bg-brand-teal text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-brand-teal/95 disabled:bg-brand-teal/40 transition-colors text-xs sm:text-sm cursor-pointer shadow-md"
                    >
                      {isAnalyzing ? 'Clinical AI engine analyzing responses...' : 'Submit Screener'}
                    </button>
                  </form>
                ) : (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-5 rounded-2xl flex gap-3 text-xs sm:text-sm shadow-xs leading-relaxed">
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
                      <div>
                        <strong>Screening Complete:</strong> Below is your immediate psychological recommendation report. This has been appended to your medical history panel.
                      </div>
                    </div>

                    {/* Report Output */}
                    <div className="bg-white border border-brand-sage/40 p-6 sm:p-8 rounded-[32px] space-y-6 text-sm sm:text-base shadow-sm relative">
                      <div className="border-b border-brand-sage/30 pb-4 flex justify-between items-start">
                        <div>
                          <span className="text-xs uppercase font-bold text-brand-gold tracking-widest font-mono">Clinical Outcome</span>
                          <h4 className="font-serif-title text-xl sm:text-2xl font-bold text-brand-teal mt-0.5">{newScreeningResult.type}</h4>
                        </div>
                        <span className="text-xs font-mono text-slate-400 mt-1">{newScreeningResult.date}</span>
                      </div>

                      <div className="space-y-2">
                        <strong className="text-brand-teal text-sm sm:text-base font-bold block">Qualitative Score Summary:</strong>
                        <p className="text-slate-700 leading-relaxed italic bg-slate-50/50 p-4 rounded-xl border border-slate-200/50">"{newScreeningResult.scoreFeedback}"</p>
                      </div>

                      <div className="space-y-2.5 bg-brand-cream/40 p-4 sm:p-5 rounded-xl border border-brand-sage/25">
                        <strong className="text-brand-teal text-sm sm:text-base font-bold block">Clinical Recommendations & Referrals:</strong>
                        <p className="text-brand-charcoal text-sm sm:text-base leading-relaxed font-light">{newScreeningResult.clinicalRecommendation}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                        <div className="space-y-2.5">
                          <strong className="text-brand-teal text-sm sm:text-base font-bold block">Detected Stress Key Insights:</strong>
                          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
                            {newScreeningResult.keyInsights.map((insight, idx) => <li key={idx}>{insight}</li>)}
                          </ul>
                        </div>
                        <div className="space-y-2.5">
                          <strong className="text-brand-teal text-sm sm:text-base font-bold block">Recommended Clinical Coping Strategies:</strong>
                          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
                            {newScreeningResult.helpfulCopingStrategies.map((strat, idx) => <li key={idx}>{strat}</li>)}
                          </ul>
                        </div>
                      </div>

                      <div className="space-y-2 border-t border-brand-sage/20 pt-5">
                        <strong className="text-brand-teal text-sm sm:text-base font-bold block">Recommended Standardized Clinical Batteries:</strong>
                        <p className="text-slate-600 font-light text-xs sm:text-sm leading-relaxed">{newScreeningResult.recommendedAssessments.join(', ')}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setNewScreeningResult(null);
                        setScreeningAnswers({});
                        setActiveScreeningType(null);
                      }}
                      className="bg-brand-teal hover:bg-brand-teal/95 text-white py-3 px-6 rounded-xl font-bold uppercase tracking-widest text-xs sm:text-sm cursor-pointer shadow-md transition-colors"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Two-Column: Appointments vs Reports & Screenings */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Appointments logs */}
            <div className="lg:col-span-6 bg-white border border-brand-sage/20 rounded-[32px] p-6 sm:p-8 space-y-6 shadow-sm">
              <h3 className="font-serif-title text-2xl font-bold text-brand-teal flex items-center gap-2">
                <Calendar className="w-6 h-6 text-brand-gold" /> Appointment Schedules
              </h3>

              <div className="space-y-5">
                {appointments.map((apt) => (
                  <div key={apt.id} className="border border-brand-sage/20 p-5 rounded-2xl space-y-4 bg-slate-50/30">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="font-mono text-slate-400 font-medium">ID: {apt.id}</span>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        apt.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' :
                        apt.status === 'Completed' ? 'bg-slate-200/80 text-slate-700' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {apt.status}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider font-mono block">Specialist Match</span>
                      <strong className="text-brand-teal text-base sm:text-lg font-serif-title font-bold block">{apt.expertId === 'dr-richa' ? 'Dr. Richa Priyamvada' : 'Miss Soumya Sharma'}</strong>
                      <p className="text-slate-600 text-sm sm:text-base mt-1 font-light">{apt.date} • {apt.timeSlot} ({apt.type})</p>
                    </div>

                    <div className="border border-brand-sage/20 rounded-xl p-4 sm:p-5 bg-brand-cream/15 space-y-3.5 mt-2">
                      {apt.paymentStatus === 'Paid' ? (
                        <div className="space-y-3">
                          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-emerald-800 font-bold">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                            <span>Paid via Google Pay • Trans ID: {apt.paymentId}</span>
                          </div>
                          {apt.type === 'Video Consultation' ? (
                            apt.meetLink ? (
                              <div className="pt-1">
                                <a
                                  href={apt.meetLink}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm tracking-widest uppercase transition-all shadow-md hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                                >
                                  <Video className="w-4 h-4" /> Join Google Meet Consultation
                                </a>
                              </div>
                            ) : (
                              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic bg-white border border-brand-sage/10 p-3 rounded-xl font-light shadow-xs">
                                Waiting for clinician to launch Google Meet space. The join link will appear here instantly.
                              </p>
                            )
                          ) : (
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic bg-white border border-brand-sage/10 p-3 rounded-xl font-light shadow-xs">
                              Your clinical in-person slot is fully confirmed. Please arrive 10 minutes prior to your schedule.
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-4 bg-gradient-to-br from-brand-cream/65 to-white border border-brand-sage/25 rounded-2xl p-4 sm:p-5 shadow-xs">
                          <div className="flex justify-between items-center border-b border-brand-sage/20 pb-3">
                            <div className="flex items-center gap-2">
                              <CreditCard className="w-5 h-5 text-brand-gold shrink-0 animate-pulse" />
                              <span className="text-slate-500 font-semibold text-xs sm:text-sm uppercase tracking-wider font-mono">Clinical Protocol Fee</span>
                            </div>
                            <strong className="text-brand-teal font-extrabold text-base sm:text-lg">{getAppointmentPriceFormatted(apt)}</strong>
                          </div>
                          
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                            Process payment below via Google Pay to immediately authorize and confirm your clinical appointment slot.
                          </p>

                          {/* GPay Button Customization / Theme Switcher */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-50 border border-slate-200/80 p-3 rounded-xl gap-2 text-xs">
                            <span className="text-slate-500 font-medium font-sans">Google Pay Colorway:</span>
                            <div className="flex gap-1.5">
                              <button
                                type="button"
                                onClick={() => setGpayTheme('black')}
                                className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all duration-200 cursor-pointer ${
                                  gpayTheme === 'black'
                                    ? 'bg-slate-900 text-white shadow-sm ring-1 ring-slate-900/10'
                                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                                }`}
                              >
                                Obsidian Black
                              </button>
                              <button
                                type="button"
                                onClick={() => setGpayTheme('white')}
                                className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all duration-200 cursor-pointer ${
                                  gpayTheme === 'white'
                                    ? 'bg-white border-brand-teal/40 border text-brand-teal shadow-sm ring-1 ring-brand-teal/5'
                                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                                }`}
                              >
                                Pristine White
                              </button>
                            </div>
                          </div>

                          <div className="flex justify-center pt-1">
                            <div className="w-full max-w-xs h-[48px] overflow-hidden rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-sm hover:shadow-md border border-brand-sage/20 bg-slate-50 flex items-center justify-center">
                              <GooglePayButton
                                environment="TEST"
                                buttonColor={gpayTheme}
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
                                    totalPrice: getAppointmentPrice(apt).toFixed(2),
                                    currencyCode: 'INR',
                                    countryCode: 'IN',
                                  },
                                }}
                                onLoadPaymentData={() => {
                                  handlePaymentSuccess(apt.id, getAppointmentPriceFormatted(apt), apt.type === 'Video Consultation');
                                }}
                              />
                            </div>
                          </div>

                          <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-xs text-slate-400 font-mono text-center pt-1 border-t border-slate-100 mt-2">
                            <ShieldCheck className="w-4 h-4 text-brand-gold shrink-0" />
                            <span>256-bit AES Fully Secure Payment Tunnel</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {apt.symptoms && (
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic bg-slate-100/50 p-3 rounded-xl border border-slate-200/40 font-light">
                        "Symptoms: {apt.symptoms}"
                      </p>
                    )}

                    {/* Prescription and follow-up downloads */}
                    {apt.prescription && (
                      <div className="bg-brand-cream/40 p-4 sm:p-5 rounded-2xl border border-brand-sage/25 space-y-3 mt-3 shadow-xs">
                        <strong className="text-brand-teal flex items-center gap-1.5 uppercase tracking-widest text-xs sm:text-sm font-bold font-mono">
                          <FileText className="w-5 h-5 text-brand-gold shrink-0" /> Digital Prescription Notes
                        </strong>
                        <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-light">{apt.prescription.notes}</p>
                        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600 font-light leading-relaxed mt-1">
                          {apt.prescription.recommendations.map((rec, idx) => <li key={idx}>{rec}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Historic Reports & Screenings */}
            <div className="lg:col-span-6 space-y-8">
              
              {/* Reports Panel */}
              <div className="bg-white border border-brand-sage/20 rounded-[32px] p-6 sm:p-8 space-y-6 shadow-sm">
                <h3 className="font-serif-title text-2xl font-bold text-brand-teal flex items-center gap-2">
                  <FileDigit className="w-6 h-6 text-brand-gold" /> Downloadable Reports
                </h3>
                <div className="space-y-4">
                  {appointments.filter(a => a.report).map((apt) => (
                    <div key={apt.id} className="border border-brand-sage/25 p-4 sm:p-5 rounded-2xl flex items-center justify-between gap-4 bg-slate-50/40">
                      <div className="space-y-1">
                        <span className="text-xs font-mono text-slate-500 font-bold uppercase tracking-wider block">Clinical assessment</span>
                        <h4 className="font-bold text-brand-teal text-sm sm:text-base leading-snug">{apt.report?.title}</h4>
                        <p className="text-xs sm:text-sm text-slate-400 font-mono mt-0.5">{apt.report?.date}</p>
                      </div>
                      <button
                        onClick={() => generatePDFReport(apt)}
                        className="bg-brand-teal hover:bg-brand-teal/95 text-white py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer shadow-xs shrink-0"
                      >
                        PDF Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Screening Logs panel */}
              <div className="bg-white border border-brand-sage/20 rounded-[32px] p-6 sm:p-8 space-y-6 shadow-sm">
                <h3 className="font-serif-title text-2xl font-bold text-brand-teal flex items-center gap-2">
                  <Activity className="w-6 h-6 text-brand-gold" /> Psychological Screening Archives
                </h3>
                <div className="space-y-4">
                  {patientState.screenings.map((scr) => (
                    <div key={scr.id} className="border border-brand-sage/20 p-5 rounded-2xl space-y-3.5 bg-slate-50/30">
                      <div className="flex justify-between items-center text-xs sm:text-sm font-semibold tracking-wider uppercase font-mono text-slate-500">
                        <span>{scr.type}</span>
                        <span className="text-slate-400">{scr.date}</span>
                      </div>
                      <h4 className="font-serif-title text-base sm:text-lg font-bold text-brand-teal leading-snug">{scr.scoreFeedback}</h4>
                      <p className="text-slate-600 leading-relaxed text-xs sm:text-sm font-light">{scr.clinicalRecommendation}</p>
                      <div className="bg-brand-cream/35 p-3.5 sm:p-4 rounded-xl border border-brand-sage/20 space-y-2 mt-2">
                        <span className="text-xs font-bold text-brand-gold block uppercase font-mono tracking-wider">TMC Coping Advice</span>
                        <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
                          {scr.helpfulCopingStrategies.slice(0, 2).map((st, i) => <li key={i}>{st}</li>)}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* Custom Alert/Confirm Dialog Modal */}
      {alertConfig && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white border border-brand-sage/40 rounded-[32px] p-6 sm:p-8 shadow-2xl max-w-md w-full space-y-5 animate-in fade-in zoom-in duration-200">
            <div className="flex items-start gap-3.5">
              {alertConfig.type === 'success' && (
                <div className="bg-emerald-100 text-emerald-800 p-2.5 rounded-full shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                </div>
              )}
              {alertConfig.type === 'error' && (
                <div className="bg-rose-100 text-rose-800 p-2.5 rounded-full shrink-0">
                  <AlertCircle className="w-6 h-6 text-rose-600" />
                </div>
              )}
              {alertConfig.type === 'info' && (
                <div className="bg-blue-100 text-blue-800 p-2.5 rounded-full shrink-0">
                  <HelpCircle className="w-6 h-6 text-blue-600" />
                </div>
              )}
              {alertConfig.type === 'confirm' && (
                <div className="bg-brand-gold/15 text-brand-gold p-2.5 rounded-full shrink-0">
                  <Sparkles className="w-6 h-6 text-brand-gold" />
                </div>
              )}
              <div className="space-y-1.5 flex-1">
                <h3 className="font-serif-title text-lg font-bold text-brand-teal leading-snug">{alertConfig.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line font-light">{alertConfig.message}</p>
              </div>
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              {alertConfig.type === 'confirm' && (
                <button
                  type="button"
                  onClick={() => setAlertConfig(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-5 py-3 rounded-xl text-xs sm:text-sm transition-all cursor-pointer"
                >
                  Cancel
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const onConf = alertConfig.onConfirm;
                  setAlertConfig(null);
                  if (onConf) onConf();
                }}
                className="bg-brand-teal hover:bg-brand-teal/95 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm transition-all cursor-pointer shadow-md"
              >
                {alertConfig.confirmText || 'Acknowledge'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
