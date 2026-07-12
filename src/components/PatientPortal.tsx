import React, { useState, useEffect } from 'react';
import { 
  Lock, Calendar, FileText, Activity, ShieldCheck, Video, 
  CreditCard, Sparkles, AlertCircle, FileDigit, HelpCircle, CheckCircle2 
} from 'lucide-react';
import { Appointment, PsychologicalScreeningResult, PatientState } from '../types';
import { getAppointments, updateAppointmentPayment, updateAppointmentStatus } from '../lib/appointmentsStore';
import { googleSignIn } from '../lib/googleAuth';
import GooglePayButton from '@google-pay/button-react';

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

  const handlePaymentSuccess = (appointmentId: string) => {
    const txnId = 'gpay-txn-' + Math.random().toString(36).substring(2, 11).toUpperCase();
    updateAppointmentPayment(appointmentId, 'Paid', txnId);
    updateAppointmentStatus(appointmentId, 'Confirmed');
    showAlert(
      "Payment Successful",
      `✓ Payment of ₹1,500.00 processed successfully via Google Pay!\n\nTransaction ID: ${txnId}\nStatus: Confirmed\n\nYour Video Consultation is now active. Please click 'Join Google Meet' below to enter the live room when scheduled.`,
      "success"
    );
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
        // Premium login portal
        <div className="max-w-md mx-auto bg-white border border-brand-sage/40 rounded-3xl p-8 shadow-xl space-y-6 mt-12">
          <div className="text-center space-y-2">
            <span className="text-[10px] uppercase font-bold text-brand-gold tracking-widest font-mono">Confidential Access</span>
            <h1 className="font-serif-title text-3xl font-bold text-brand-teal">TMC Patient Portal</h1>
            <p className="text-xs text-slate-500 leading-relaxed">
              Login securely to review diagnostic reports, download digital prescriptions, manage bookings, and launch screening tools.
            </p>
          </div>

          <div className="bg-brand-cream/50 border border-brand-sage/10 p-4 rounded-xl text-[11px] text-brand-teal leading-relaxed">
            <strong>Intake Testing Account:</strong> <br />
            Email: <code className="bg-slate-100 px-1 font-bold">patient@tmc.com</code> • Password: <code className="bg-slate-100 px-1 font-bold">secure</code>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-600 font-bold mb-1">Registered Email Address</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
                className="w-full p-2.5 border border-brand-sage rounded-lg focus:outline-brand-teal"
              />
            </div>
            <div>
              <label className="block text-slate-600 font-bold mb-1">Access Password</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
                className="w-full p-2.5 border border-brand-sage rounded-lg focus:outline-brand-teal"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-brand-teal text-white py-3 rounded-xl font-bold hover:bg-brand-teal/95 transition-colors uppercase tracking-wider cursor-pointer"
            >
              Verify Credentials
            </button>
          </form>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink mx-4 text-slate-400 text-[10px] uppercase font-mono tracking-wider">or Connect Google Identity</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full bg-white border border-slate-300 text-slate-700 py-2.5 rounded-xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2 text-xs shadow-sm cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5.04c1.61 0 3.09.55 4.22 1.63l3.15-3.15C17.43 1.73 14.91 1 12 1 7.35 1 3.4 3.65 1.5 7.5l3.6 2.8C6.01 7.23 8.76 5.04 12 5.04z" />
              <path fill="#4285F4" d="M23.5 12.25c0-.82-.07-1.61-.21-2.38H12v4.51h6.46c-.28 1.48-1.11 2.73-2.37 3.58l3.68 2.85c2.15-1.98 3.73-4.9 3.73-8.56z" />
              <path fill="#FBBC05" d="M5.1 14.7c-.24-.73-.38-1.5-.38-2.3s.14-1.57.38-2.3L1.5 7.3C.54 9.22 0 11.35 0 13.6s.54 4.38 1.5 6.3l3.6-3.2z" />
              <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.68-2.85c-1.11.74-2.53 1.18-4.28 1.18-3.24 0-5.99-2.19-6.97-5.26l-3.6 2.8C3.4 20.35 7.35 23 12 23z" />
            </svg>
            Sign in with Google
          </button>

          <div className="text-center text-[10px] text-slate-400 flex items-center justify-center gap-1.5 pt-2">
            <ShieldCheck className="w-4 h-4 text-brand-gold" /> End-to-End HIPAA Confidentiality Assured
          </div>
        </div>
      ) : (
        // Logged-in Patient Dashboard
        <div className="space-y-12">
          
          {/* Top Panel */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-brand-teal text-white p-6 rounded-3xl shadow-md">
            <div>
              <span className="text-xs text-brand-sage font-bold uppercase tracking-widest font-mono">Welcome Back</span>
              <h1 className="font-serif-title text-3xl font-bold mt-0.5">{patientState.name}</h1>
              <p className="text-xs text-brand-sage mt-1">ID: {patientState.id} • Registered Phone: {patientState.phone}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onBookAppointment()}
                className="bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90 text-xs font-bold px-4 py-2 rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
              >
                Schedule New Slots
              </button>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Video Session Trigger */}
          {appointments.some(a => a.status === 'Confirmed' || a.status === 'Completed') && !showVideoCall && (
            <div className="bg-rose-50 border border-rose-200 text-rose-900 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex gap-3 items-start text-xs leading-relaxed">
                <Video className="w-6 h-6 text-rose-600 shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <strong>Upcoming Video Consultation Room Ready:</strong>
                  <p className="text-slate-500 mt-1">Your teleconsultation workspace with Dr. Richa is available. Confirm your audio/video access before joining.</p>
                </div>
              </div>
              <button
                onClick={() => setShowVideoCall(true)}
                className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shrink-0 cursor-pointer"
              >
                Enter Consultation Room
              </button>
            </div>
          )}

          {/* Active Video Call Simulation Room */}
          {showVideoCall && (
            <div className="bg-slate-900 text-white rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl animate-in fade-in duration-300">
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <h3 className="font-serif-title text-xl font-bold flex items-center gap-2 text-rose-400">
                  <Video className="w-5 h-5 animate-pulse" /> Live Teleconsultation
                </h3>
                <button
                  onClick={() => setShowVideoCall(false)}
                  className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-1.5 px-3 rounded-lg"
                >
                  Leave Session
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Simulated Web Cam Streams */}
                <div className="lg:col-span-8 grid grid-cols-2 gap-4">
                  {/* Doctor Screen */}
                  <div className="relative h-60 bg-slate-800 rounded-2xl overflow-hidden border border-white/15 flex items-center justify-center">
                    <img 
                      src="https://themindcushion.in/wp-content/uploads/2023/03/DrRicha-1-e1683646532796.jpeg" 
                      alt="Dr. Richa" 
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-3 left-3 bg-brand-teal/90 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      Dr. Richa Priyamvada (Director)
                    </span>
                  </div>

                  {/* Patient Screen */}
                  <div className="relative h-60 bg-slate-800 rounded-2xl overflow-hidden border border-white/15 flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="w-16 h-16 rounded-full bg-brand-gold/20 text-brand-gold flex items-center justify-center text-xl font-bold mx-auto mb-2 animate-pulse">
                        AS
                      </div>
                      <span className="text-xs text-slate-400">Your camera feed is active</span>
                    </div>
                    <span className="absolute bottom-3 left-3 bg-slate-700 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      Anand Sen (Patient)
                    </span>
                  </div>
                </div>

                {/* Simulated Chat & Notes panel */}
                <div className="lg:col-span-4 bg-slate-850 border border-white/10 rounded-2xl p-4 flex flex-col h-[320px] justify-between">
                  <span className="text-[10px] uppercase font-bold text-brand-gold tracking-wider font-mono">In-Session Secure Chat</span>
                  <div className="flex-1 overflow-y-auto space-y-2.5 my-3 pr-1 text-xs custom-scrollbar">
                    {callChatList.map((chat, idx) => (
                      <div key={idx} className={`p-2 rounded-xl leading-relaxed ${chat.sender === 'You' ? 'bg-brand-teal text-white ml-6' : 'bg-slate-800 text-slate-200 mr-6'}`}>
                        <strong className="text-[9px] uppercase block tracking-wider text-brand-gold">{chat.sender}</strong>
                        <p className="mt-0.5">{chat.text}</p>
                      </div>
                    ))}
                  </div>
                  <form onSubmit={handleCallChatSend} className="flex gap-2">
                    <input
                      type="text"
                      value={callMessage}
                      onChange={(e) => setCallMessage(e.target.value)}
                      placeholder="Type a clinical question..."
                      className="flex-1 bg-slate-850 border border-white/10 rounded-lg p-2 text-xs focus:outline-none"
                    />
                    <button type="submit" className="bg-brand-teal text-white px-3 rounded-lg text-xs font-bold">Send</button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* Screening Launcher Tool */}
          <div className="bg-white border border-brand-sage/20 rounded-3xl p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-brand-teal/5 text-brand-teal rounded-xl">
                <Sparkles className="w-5 h-5 text-brand-gold" />
              </div>
              <div>
                <h3 className="font-serif-title text-2xl font-bold text-brand-teal">Diagnostic Psychological Screeners</h3>
                <p className="text-xs text-slate-500 mt-0.5">Choose an online metric and answer symptoms-related questions. Our AI parses parameters and guides clinical match pathways.</p>
              </div>
            </div>

            {!activeScreeningType ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border border-brand-sage/20 p-5 rounded-2xl hover:bg-brand-teal/5 transition-colors space-y-3">
                  <h4 className="font-bold text-brand-teal text-sm">PHQ-9/GAD-7 Mood Stress Screener</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Evaluates persistent depressive patterns, somatic panic indicators, and autonomic general worrying cycles.
                  </p>
                  <button
                    onClick={() => {
                      setActiveScreeningType('mood');
                      setScreeningAnswers({});
                      setNewScreeningResult(null);
                    }}
                    className="text-xs text-brand-gold font-bold flex items-center gap-1 hover:underline"
                  >
                    Start checklist →
                  </button>
                </div>

                <div className="border border-brand-sage/20 p-5 rounded-2xl hover:bg-brand-teal/5 transition-colors space-y-3">
                  <h4 className="font-bold text-brand-teal text-sm">ASRS ADHD Attentional Screener</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Evaluates adult inattentiveness, clutter tendencies, impulsive actions, and pre-frontal planning deficit indices.
                  </p>
                  <button
                    onClick={() => {
                      setActiveScreeningType('adhd');
                      setScreeningAnswers({});
                      setNewScreeningResult(null);
                    }}
                    className="text-xs text-brand-gold font-bold flex items-center gap-1 hover:underline"
                  >
                    Start checklist →
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-6">
                <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                  <h4 className="font-serif-title text-lg font-bold text-brand-teal">
                    {activeScreeningType === 'mood' ? 'Mood Stress Checksheet' : 'ADHD Attentional Checksheet'}
                  </h4>
                  <button
                    onClick={() => setActiveScreeningType(null)}
                    className="text-xs text-slate-500 hover:text-slate-800"
                  >
                    Close checklist
                  </button>
                </div>

                {!newScreeningResult ? (
                  <form onSubmit={handleScreeningSubmit} className="space-y-6 text-xs">
                    <p className="text-slate-500 italic">Please answer honestly. All responses are securely handled using Gemini server-side processing.</p>
                    <div className="space-y-4">
                      {getScreeningQuestions().map((q) => (
                        <div key={q.id} className="space-y-2 bg-white p-4 rounded-xl border border-slate-200/50">
                          <p className="font-semibold text-brand-charcoal">{q.text}</p>
                          <div className="flex gap-2 flex-wrap">
                            {['Not at all', 'Several days', 'More than half the days', 'Nearly every day'].map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleScreeningOptionSelect(q.id, opt)}
                                className={`px-3 py-1.5 rounded-lg border text-[11px] font-medium transition-all ${
                                  screeningAnswers[q.id] === opt
                                    ? 'bg-brand-teal border-brand-teal text-white font-bold'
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
                      className="w-full bg-brand-teal text-white py-3 rounded-xl font-bold uppercase tracking-wider hover:bg-brand-teal/95 disabled:bg-brand-teal/40 cursor-pointer"
                    >
                      {isAnalyzing ? 'Clinical AI engine analyzing responses...' : 'Submit Screener'}
                    </button>
                  </form>
                ) : (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex gap-3 text-xs">
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                      <div>
                        <strong>Screening Complete:</strong> Below is your immediate psychological recommendation report. This has been appended to your medical history panel.
                      </div>
                    </div>

                    {/* Report Output */}
                    <div className="bg-white border border-brand-sage p-6 rounded-2xl space-y-4 text-xs">
                      <div className="border-b border-brand-sage/30 pb-3 flex justify-between">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-brand-gold tracking-widest font-mono">Clinical Outcome</span>
                          <h4 className="font-serif-title text-xl font-bold text-brand-teal">{newScreeningResult.type}</h4>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400 mt-1">{newScreeningResult.date}</span>
                      </div>

                      <div className="space-y-2">
                        <strong className="text-brand-teal">Qualitative Score Summary:</strong>
                        <p className="text-slate-600 leading-relaxed italic">"{newScreeningResult.scoreFeedback}"</p>
                      </div>

                      <div className="space-y-2 bg-brand-cream/50 p-3 rounded-lg border border-brand-sage/25">
                        <strong className="text-brand-teal">Clinical Recommendations & Referrals:</strong>
                        <p className="text-brand-charcoal">{newScreeningResult.clinicalRecommendation}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <strong className="text-brand-teal">Detected Stress Key Insights:</strong>
                          <ul className="list-disc pl-4 space-y-1.5 text-slate-500">
                            {newScreeningResult.keyInsights.map((insight, idx) => <li key={idx}>{insight}</li>)}
                          </ul>
                        </div>
                        <div className="space-y-2">
                          <strong className="text-brand-teal">Recommended Clinical Coping Strategies:</strong>
                          <ul className="list-disc pl-4 space-y-1.5 text-slate-500">
                            {newScreeningResult.helpfulCopingStrategies.map((strat, idx) => <li key={idx}>{strat}</li>)}
                          </ul>
                        </div>
                      </div>

                      <div className="space-y-2 border-t border-brand-sage/20 pt-4">
                        <strong className="text-brand-teal">Recommended Standardized Clinical Batteries:</strong>
                        <p className="text-slate-500">{newScreeningResult.recommendedAssessments.join(', ')}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setNewScreeningResult(null);
                        setScreeningAnswers({});
                        setActiveScreeningType(null);
                      }}
                      className="bg-brand-teal text-white py-2 px-5 rounded-lg font-bold"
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
            <div className="lg:col-span-6 bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-6">
              <h3 className="font-serif-title text-2xl font-bold text-brand-teal flex items-center gap-2">
                <Calendar className="w-5 h-5 text-brand-gold" /> Appointment Schedules
              </h3>

              <div className="space-y-4">
                {appointments.map((apt) => (
                  <div key={apt.id} className="border border-brand-sage/10 p-4 rounded-xl space-y-2.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-mono text-slate-400">ID: {apt.id}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                        apt.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700' :
                        apt.status === 'Completed' ? 'bg-slate-100 text-slate-600' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>

                    <div className="text-xs">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Specialist Match</span>
                      <strong className="text-brand-teal text-sm">{apt.expertId === 'dr-richa' ? 'Dr. Richa Priyamvada' : 'Miss Soumya Sharma'}</strong>
                      <p className="text-slate-500 mt-1">{apt.date} • {apt.timeSlot} ({apt.type})</p>
                    </div>

                    {apt.type === 'Video Consultation' && (
                      <div className="border border-brand-sage/20 rounded-xl p-3 bg-brand-cream/20 space-y-2 mt-1">
                        {apt.paymentStatus === 'Paid' ? (
                          <div className="space-y-2">
                            <div className="flex items-center gap-1.5 text-[11px] text-emerald-800 font-bold">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                              <span>Paid via Google Pay • Trans ID: {apt.paymentId}</span>
                            </div>
                            {apt.meetLink ? (
                              <div className="pt-1">
                                <a
                                  href={apt.meetLink}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-lg text-xs tracking-wider transition-colors"
                                >
                                  <Video className="w-4 h-4" /> Join Google Meet Consultation
                                </a>
                              </div>
                            ) : (
                              <p className="text-[10px] text-slate-500 leading-relaxed italic bg-white border border-brand-sage/10 p-2 rounded">
                                Waiting for clinician to launch Google Meet space. The join link will appear here instantly.
                              </p>
                            )}
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="flex justify-between items-center text-[11px]">
                              <span className="text-slate-500 font-semibold uppercase font-mono tracking-wider">Session Fee:</span>
                              <strong className="text-brand-teal font-bold text-sm">₹1,500.00</strong>
                            </div>
                            <p className="text-[10px] text-slate-500 leading-relaxed">
                              Please process payment below via Google Pay to authorize and auto-generate your Google Meet session link.
                            </p>
                            <div className="flex justify-center pt-1">
                              <GooglePayButton
                                environment="TEST"
                                buttonColor="black"
                                buttonType="pay"
                                className="cursor-pointer"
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
                                    totalPrice: '1500.00',
                                    currencyCode: 'INR',
                                    countryCode: 'IN',
                                  },
                                }}
                                onLoadPaymentData={() => {
                                  handlePaymentSuccess(apt.id);
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {apt.symptoms && (
                      <p className="text-[11px] text-slate-400 leading-normal italic">
                        "Symptoms: {apt.symptoms}"
                      </p>
                    )}

                    {/* Prescription and follow-up downloads */}
                    {apt.prescription && (
                      <div className="bg-brand-cream/50 p-3 rounded-lg border border-brand-sage/20 text-[11px] space-y-2 mt-2">
                        <strong className="text-brand-teal flex items-center gap-1 uppercase tracking-wider text-[9px]">
                          <FileText className="w-4 h-4 text-brand-gold" /> Digital Prescription Notes
                        </strong>
                        <p className="text-slate-500 leading-normal">{apt.prescription.notes}</p>
                        <ul className="list-disc pl-4 space-y-1 text-slate-600 mt-1">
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
              <div className="bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4">
                <h3 className="font-serif-title text-2xl font-bold text-brand-teal flex items-center gap-2">
                  <FileDigit className="w-5 h-5 text-brand-gold" /> Downloadable Reports
                </h3>
                <div className="space-y-3">
                  {appointments.filter(a => a.report).map((apt) => (
                    <div key={apt.id} className="border border-brand-sage/10 p-3.5 rounded-xl flex items-center justify-between text-xs">
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider">Clinical assessment</span>
                        <h4 className="font-bold text-brand-teal">{apt.report?.title}</h4>
                        <p className="text-[10px] text-slate-400">{apt.report?.date}</p>
                      </div>
                      <button
                        onClick={() => showAlert(
                          "Encripted Download Started",
                          `Initiating encrypted download of certified file ${apt.report?.id}.pdf from TMC Bhopal secure medical registry.`,
                          "info"
                        )}
                        className="bg-brand-teal text-white p-2 rounded-lg hover:bg-brand-teal/95 text-[10px] font-bold uppercase cursor-pointer"
                      >
                        PDF Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Screening Logs panel */}
              <div className="bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4">
                <h3 className="font-serif-title text-2xl font-bold text-brand-teal flex items-center gap-2">
                  <Activity className="w-5 h-5 text-brand-gold" /> Psychological screening archives
                </h3>
                <div className="space-y-3">
                  {patientState.screenings.map((scr) => (
                    <div key={scr.id} className="border border-brand-sage/10 p-4 rounded-xl text-xs space-y-2">
                      <div className="flex justify-between font-mono text-[10px] text-slate-400 font-bold">
                        <span>{scr.type}</span>
                        <span>{scr.date}</span>
                      </div>
                      <h4 className="font-serif-title text-base font-bold text-brand-teal leading-snug">{scr.scoreFeedback}</h4>
                      <p className="text-slate-500 leading-relaxed text-[11px]">{scr.clinicalRecommendation}</p>
                      <div className="bg-brand-cream/30 p-2 rounded-lg border border-brand-sage/10">
                        <span className="text-[9px] font-bold text-brand-gold block uppercase font-mono">TMC Coping Advice</span>
                        <ul className="list-disc pl-4 space-y-0.5 text-[10px] text-slate-500 mt-1">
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
          <div className="bg-white border border-brand-sage/40 rounded-3xl p-6 shadow-2xl max-w-md w-full space-y-4 animate-in fade-in zoom-in duration-200">
            <div className="flex items-start gap-3">
              {alertConfig.type === 'success' && (
                <div className="bg-emerald-100 text-emerald-800 p-2 rounded-full shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                </div>
              )}
              {alertConfig.type === 'error' && (
                <div className="bg-rose-100 text-rose-800 p-2 rounded-full shrink-0">
                  <AlertCircle className="w-6 h-6 text-rose-600" />
                </div>
              )}
              {alertConfig.type === 'info' && (
                <div className="bg-blue-100 text-blue-800 p-2 rounded-full shrink-0">
                  <HelpCircle className="w-6 h-6 text-blue-600" />
                </div>
              )}
              {alertConfig.type === 'confirm' && (
                <div className="bg-brand-gold/15 text-brand-gold p-2 rounded-full shrink-0">
                  <Sparkles className="w-6 h-6 text-brand-gold" />
                </div>
              )}
              <div className="space-y-1">
                <h3 className="font-serif-title text-base font-bold text-brand-teal">{alertConfig.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">{alertConfig.message}</p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              {alertConfig.type === 'confirm' && (
                <button
                  type="button"
                  onClick={() => setAlertConfig(null)}
                  className="bg-slate-100 text-slate-700 font-bold px-4 py-2 rounded-xl text-xs hover:bg-slate-200 transition-colors cursor-pointer"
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
                className="bg-brand-teal text-white font-bold px-4 py-2 rounded-xl text-xs hover:bg-brand-teal/95 transition-colors cursor-pointer"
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
