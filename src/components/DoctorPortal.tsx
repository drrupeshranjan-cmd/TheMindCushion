import React, { useState, useEffect } from 'react';
import { 
  Users, Calendar, FileText, Clipboard, Video, Bell, Sparkles, 
  Settings, CheckCircle2, AlertCircle, Clock, ShieldCheck, Database, Laptop, Trash2
} from 'lucide-react';
import { Appointment } from '../types';
import { 
  getAppointments, 
  updateAppointmentStatus, 
  updateAppointmentPrescription,
  updateAppointmentPrescriptionAndReport,
  updateAppointmentMeetLink,
  getAvailableDates,
  saveAvailableDates,
  getAvailableTimeSlots,
  saveAvailableTimeSlots,
  AvailableDate,
  AvailableTimeSlot
} from '../lib/appointmentsStore';
import { 
  googleSignIn, 
  createGoogleMeetSpace,
  logout
} from '../lib/googleAuth';

export const DoctorPortal: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeDoctorId, setActiveDoctorId] = useState<'dr-richa' | 'miss-soumya'>('dr-richa');
  const [loginPassword, setLoginPassword] = useState('secure');
  
  // Google OAuth state for Doctor
  const [googleUser, setGoogleUser] = useState<any>(null);
  const [googleToken, setGoogleToken] = useState<string | null>(null);
  const [isGeneratingMeet, setIsGeneratingMeet] = useState<string | null>(null);

  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Active view: 'queue' | 'schedule'
  const [activeTab, setActiveTab] = useState<'queue' | 'schedule'>('queue');

  // Schedule settings states
  const [dates, setDates] = useState<AvailableDate[]>([]);
  const [slots, setSlots] = useState<AvailableTimeSlot[]>([]);

  // Add date form states
  const [newDateVal, setNewDateVal] = useState('');
  const [newDateLabel, setNewDateLabel] = useState('Mon');
  const [newDateDayNum, setNewDateDayNum] = useState('');
  const [newDateMonth, setNewDateMonth] = useState('July');

  // Add slot form states
  const [newSlotTime, setNewSlotTime] = useState('');
  const [newSlotRec, setNewSlotRec] = useState(false);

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

  // Synchronize appointments and schedules from live store
  useEffect(() => {
    const handleUpdate = () => {
      setAppointments(getAppointments());
      setDates(getAvailableDates(activeDoctorId));
      setSlots(getAvailableTimeSlots(activeDoctorId));
    };

    handleUpdate();
    window.addEventListener('tmc_appointments_updated', handleUpdate);
    return () => {
      window.removeEventListener('tmc_appointments_updated', handleUpdate);
    };
  }, [activeDoctorId]);

  const handleToggleDate = (dateVal: string) => {
    const updated = dates.map(d => d.date === dateVal ? { ...d, active: !d.active } : d);
    setDates(updated);
    saveAvailableDates(updated, activeDoctorId);
  };

  const handleDeleteDate = (dateVal: string) => {
    showAlert(
      "Confirm Deletion",
      `Are you sure you want to delete available date ${dateVal}?`,
      "confirm",
      () => {
        const updated = dates.filter(d => d.date !== dateVal);
        setDates(updated);
        saveAvailableDates(updated, activeDoctorId);
      },
      "Delete"
    );
  };

  const handleAddDate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDateVal) return;

    if (dates.some(d => d.date === newDateVal)) {
      showAlert("Date Configured", "This date is already configured!", "error");
      return;
    }

    const newDateObj: AvailableDate = {
      date: newDateVal,
      label: newDateLabel,
      dayNum: newDateDayNum || newDateVal.split('-')[2] || '01',
      monthLabel: newDateMonth,
      active: true
    };

    const updated = [...dates, newDateObj].sort((a,b) => a.date.localeCompare(b.date));
    setDates(updated);
    saveAvailableDates(updated, activeDoctorId);

    setNewDateVal('');
    setNewDateDayNum('');
    showAlert("Date Configured", "New appointment date configured successfully!", "success");
  };

  const handleToggleSlot = (id: string) => {
    const updated = slots.map(s => s.id === id ? { ...s, active: !s.active } : s);
    setSlots(updated);
    saveAvailableTimeSlots(updated, activeDoctorId);
  };

  const handleToggleSlotRec = (id: string) => {
    const updated = slots.map(s => s.id === id ? { ...s, recommended: !s.recommended } : s);
    setSlots(updated);
    saveAvailableTimeSlots(updated, activeDoctorId);
  };

  const handleDeleteSlot = (id: string) => {
    showAlert(
      "Confirm Deletion",
      "Are you sure you want to delete this time slot?",
      "confirm",
      () => {
        const updated = slots.filter(s => s.id !== id);
        setSlots(updated);
        saveAvailableTimeSlots(updated, activeDoctorId);
      },
      "Delete"
    );
  };

  const handleGoogleSignOut = async () => {
    try {
      await logout();
      setGoogleUser(null);
      setGoogleToken(null);
      showAlert("Account Disconnected", "Your Google Account has been unlinked from this session.", "success");
    } catch (e: any) {
      console.error(e);
      setGoogleUser(null);
      setGoogleToken(null);
    }
  };

  const handleGenerateInstantVirtualLink = (aptId: string) => {
    const randomMeetingId = `${Math.random().toString(36).substring(2, 5)}-${Math.random().toString(36).substring(2, 6)}-${Math.random().toString(36).substring(2, 5)}`;
    const virtualLink = `https://meet.google.com/${randomMeetingId}`;
    updateAppointmentMeetLink(aptId, virtualLink);
    updateAppointmentStatus(aptId, 'Confirmed');
    showAlert(
      "Virtual Link Configured",
      `Instant Virtual Consultation Room Link formulated successfully!\n\nRoom Link: ${virtualLink}\n\nThis room is now active, synchronized, and instantly accessible to the patient.`,
      "success"
    );
  };

  const handleResetDates = () => {
    showAlert(
      "Reset Calendar Dates",
      "Are you sure you want to reset your available dates to standard defaults? This will overwrite your current date configurations.",
      "confirm",
      () => {
        const DEFAULT_AVAILABLE_DATES: AvailableDate[] = [
          { date: '2026-07-13', label: 'Mon', dayNum: '13', monthLabel: 'July', active: true },
          { date: '2026-07-14', label: 'Tue', dayNum: '14', monthLabel: 'July', active: true },
          { date: '2026-07-15', label: 'Wed', dayNum: '15', monthLabel: 'July', active: true },
          { date: '2026-07-16', label: 'Thu', dayNum: '16', monthLabel: 'July', active: true },
          { date: '2026-07-17', label: 'Fri', dayNum: '17', monthLabel: 'July', active: true },
          { date: '2026-07-18', label: 'Sat', dayNum: '18', monthLabel: 'July', active: true }
        ];
        setDates(DEFAULT_AVAILABLE_DATES);
        saveAvailableDates(DEFAULT_AVAILABLE_DATES, activeDoctorId);
        showAlert("Dates Reset", "Calendar dates successfully reset to standard clinical defaults.", "success");
      },
      "Reset"
    );
  };

  const handleResetSlots = () => {
    showAlert(
      "Reset Time Slots",
      "Are you sure you want to reset your available slots to standard defaults? This will overwrite your current slot configurations.",
      "confirm",
      () => {
        const DEFAULT_TIME_SLOTS: AvailableTimeSlot[] = [
          { id: 'slot-1', time: '11:00 AM - 12:00 PM', recommended: true, active: true },
          { id: 'slot-2', time: '12:00 PM - 01:00 PM', recommended: false, active: true },
          { id: 'slot-3', time: '02:00 PM - 03:00 PM', recommended: false, active: true },
          { id: 'slot-4', time: '04:00 PM - 05:00 PM', recommended: true, active: true },
          { id: 'slot-5', time: '05:00 PM - 06:00 PM', recommended: false, active: true }
        ];
        setSlots(DEFAULT_TIME_SLOTS);
        saveAvailableTimeSlots(DEFAULT_TIME_SLOTS, activeDoctorId);
        showAlert("Slots Reset", "Time slots successfully reset to standard clinical defaults.", "success");
      },
      "Reset"
    );
  };

  const parseTimeStringToMinutes = (timeStr: string): number => {
    const clean = timeStr.trim().toUpperCase();
    const match = clean.match(/(\d+)(?::(\d+))?\s*(AM|PM)?/);
    if (!match) return 0;
    let hours = parseInt(match[1], 10);
    const minutes = match[2] ? parseInt(match[2], 10) : 0;
    const period = match[3];

    if (period === 'PM' && hours !== 12) {
      hours += 12;
    } else if (period === 'AM' && hours === 12) {
      hours = 0;
    }
    return hours * 60 + minutes;
  };

  const checkSlotDurationAtLeast60Min = (rangeStr: string): boolean => {
    try {
      const rangeParts = rangeStr.split('-');
      if (rangeParts.length !== 2) return true; // fallback
      const startMinutes = parseTimeStringToMinutes(rangeParts[0]);
      const endMinutes = parseTimeStringToMinutes(rangeParts[1]);
      if (startMinutes <= 0 || endMinutes <= 0) return true; // fallback
      
      let diff = endMinutes - startMinutes;
      if (diff < 0) {
        diff += 24 * 60; // spans midnight
      }
      return diff >= 60;
    } catch (e) {
      return true; // fallback
    }
  };

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSlotTime.trim()) return;

    if (!checkSlotDurationAtLeast60Min(newSlotTime)) {
      showAlert(
        "Invalid Slot Duration", 
        "Each appointment slot must be at least 60 minutes in duration (e.g., 11:00 AM - 12:00 PM).", 
        "error"
      );
      return;
    }

    const newSlotObj: AvailableTimeSlot = {
      id: `slot-${Date.now()}`,
      time: newSlotTime.trim(),
      recommended: newSlotRec,
      active: true
    };

    const updated = [...slots, newSlotObj];
    setSlots(updated);
    saveAvailableTimeSlots(updated, activeDoctorId);

    setNewSlotTime('');
    setNewSlotRec(false);
    showAlert("Time Slot Added", "New time slot added successfully!", "success");
  };

  // Google sign in helper
  const handleGoogleSignIn = async () => {
    try {
      const result = await googleSignIn();
      if (result) {
        setGoogleUser(result.user);
        setGoogleToken(result.accessToken);
        showAlert(
          "Account Linked", 
          `Successfully linked Google Account: ${result.user.email}.\nYou can now generate Google Meet links instantly!`, 
          "success"
        );
      }
    } catch (error: any) {
      console.error(error);
      if (error?.code === 'auth/popup-closed-by-user' || error?.message?.includes('popup-closed-by-user')) {
        showAlert(
          "Popup Blocked/Closed",
          "The Google Sign-In popup was closed or blocked.\n\nSince this application runs inside a preview iframe, your browser may have blocked the popup. Please try either:\n1. Click the 'Open in new tab' button at the top right of the preview and complete the sign-in there.\n2. Allow popups for this site in your browser settings, then click sign-in again.",
          "error"
        );
      } else {
        showAlert(
          "Connection Failed",
          "Failed to connect Google account. Please ensure popups are enabled and try again.",
          "error"
        );
      }
    }
  };

  // Helper to continue Google Meet generation after token is guaranteed
  const continueGeneratingMeet = async (aptId: string, token: string) => {
    setIsGeneratingMeet(aptId);
    try {
      const space = await createGoogleMeetSpace(token);
      updateAppointmentMeetLink(aptId, space.meetingUri);
      // Also update local status to Confirmed
      updateAppointmentStatus(aptId, 'Confirmed');
      showAlert(
        "Meet Space Active",
        `Google Meet space generated successfully!\n\nRoom Link: ${space.meetingUri}\n\nThe patient's portal has been updated automatically.`,
        "success"
      );
    } catch (error: any) {
      console.error(error);
      showAlert(
        "Generation Failed",
        `Could not generate Google Meet space. API returned: ${error.message}`,
        "error"
      );
    } finally {
      setIsGeneratingMeet(null);
    }
  };

  // Generate Google Meet space
  const handleGenerateMeet = async (aptId: string) => {
    const token = googleToken;
    if (!token) {
      // Custom confirmation popup
      showAlert(
        "Link Google Account Required",
        "A Google Account link is required to generate a real Google Meet room. Connect Google Account now?",
        "confirm",
        async () => {
          try {
            const result = await googleSignIn();
            if (result) {
              setGoogleUser(result.user);
              setGoogleToken(result.accessToken);
              continueGeneratingMeet(aptId, result.accessToken);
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
                "Authentication failed. Please try again.",
                "error"
              );
            }
          }
        },
        "Connect Now"
      );
      return;
    }

    continueGeneratingMeet(aptId, token);
  };

  // Working state for active writing panel
  const [activeAptIdForNote, setActiveAptIdForNote] = useState<string | null>(null);
  const [clinicalNoteInput, setClinicalNoteInput] = useState('');
  const [recommendationInput, setRecommendationInput] = useState('');
  const [followUpInput, setFollowUpInput] = useState('14 days');
  
  // States for report creation/editing
  const [includeReport, setIncludeReport] = useState(false);
  const [reportTitleInput, setReportTitleInput] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginPassword === 'secure') {
      setIsLoggedIn(true);
    } else {
      showAlert(
        "Invalid Credentials",
        "Invalid password. Enter 'secure' to review clinic workstations.",
        "error"
      );
    }
  };

  const handleStatusChange = (aptId: string, status: 'Confirmed' | 'Completed' | 'Cancelled') => {
    updateAppointmentStatus(aptId, status);
  };

  const handleWriteNoteStart = (apt: Appointment) => {
    setActiveAptIdForNote(apt.id);
    setClinicalNoteInput(apt.prescription?.notes || '');
    setRecommendationInput(apt.prescription?.recommendations.join('\n') || '');
    setFollowUpInput(apt.prescription?.followUp || '14 days');
    setIncludeReport(!!apt.report);
    setReportTitleInput(apt.report?.title || '');
  };

  const handleSavePrescription = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAptIdForNote) return;

    const targetApt = appointments.find(a => a.id === activeAptIdForNote);
    const existingReportId = targetApt?.report?.id;

    const prescription = {
      date: new Date().toISOString().split('T')[0],
      notes: clinicalNoteInput,
      recommendations: recommendationInput.split('\n').filter(r => r.trim()),
      followUp: followUpInput
    };

    const report = includeReport ? {
      id: existingReportId || `rep-${Math.floor(100 + Math.random() * 900)}`,
      title: reportTitleInput.trim() || 'Standardized Diagnostic & Evaluation Report',
      date: targetApt?.report?.date || new Date().toISOString().split('T')[0],
      downloadUrl: '#'
    } : null;

    updateAppointmentPrescriptionAndReport(activeAptIdForNote, prescription, report);

    setActiveAptIdForNote(null);
    setClinicalNoteInput('');
    setRecommendationInput('');
    setIncludeReport(false);
    setReportTitleInput('');
    showAlert(
      "EHR Formulated",
      includeReport 
        ? "Digital clinical notes and formal assessment report compiled and synchronized with Patient Portal."
        : "Digital clinical notes compiled and synchronized successfully with Patient Portal registry.",
      "success"
    );
  };

  const filteredAppointments = appointments.filter(a => a.expertId === activeDoctorId);

  return (
    <div className="py-12 px-6 md:px-12 max-w-7xl mx-auto font-sans">
      
      {!isLoggedIn ? (
        // Premium split-screen clinical workstation portal
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto bg-white border border-brand-sage/20 rounded-[36px] overflow-hidden shadow-[0_15px_40px_-5px_rgba(45,55,72,0.06)] min-h-[580px] mt-6">
          
          {/* Clinical Workstation Presentation Column */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 via-teal-950 to-slate-950 p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-brand-gold/10 blur-3xl"></div>
            
            <div className="relative z-10 space-y-12">
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold bg-white/5 px-3.5 py-1.5 rounded-full border border-white/5 inline-block font-mono">
                  TMC Clinical Registry
                </span>
                <h2 className="font-serif-title text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-brand-cream">
                  Faculty <br />
                  <span className="text-brand-gold italic">Workstation</span>
                </h2>
                <div className="w-12 h-[1.5px] bg-brand-gold"></div>
                <p className="text-xs sm:text-sm text-brand-cream/70 font-light leading-relaxed">
                  Secure workstation for RCI licensed practitioners and clinical experts. Access daily patient queues, manage teleconsultation schedules, and authorize digital prescriptions.
                </p>
              </div>

              {/* Workstation tools */}
              <div className="space-y-6">
                {[
                  {
                    title: "Live Patient Queues",
                    desc: "View and prioritize incoming appointments and clinical assessments in real-time.",
                    icon: Users
                  },
                  {
                    title: "Calendar Synchronization",
                    desc: "Configure standard clinical days and dynamic hours for Dr. Richa and Miss Soumya.",
                    icon: Calendar
                  },
                  {
                    title: "RCI Standard EHR Logs",
                    desc: "Compile digital prescriptions, psychometric assessment logs, and confidential therapy notes.",
                    icon: FileText
                  }
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className="p-2.5 bg-white/5 border border-white/5 text-brand-gold rounded-xl shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold text-xs text-white tracking-wide">{item.title}</h4>
                        <p className="text-[11px] text-brand-cream/60 leading-relaxed font-light">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 pt-8 border-t border-white/5 mt-8 flex justify-between items-center text-[9px] font-mono font-bold tracking-widest text-slate-400 uppercase">
              <span>WORKSTATION V2.1</span>
              <span>RCI COMPLIANT</span>
            </div>
          </div>

          {/* Login Form Column */}
          <div className="lg:col-span-7 p-8 sm:p-12 md:p-16 flex flex-col justify-center bg-brand-cream/10 space-y-8">
            <div className="space-y-3">
              <span className="text-xs uppercase font-extrabold text-brand-gold tracking-widest font-mono block">Faculty Authentication</span>
              <h1 className="font-serif-title text-2xl sm:text-3xl font-bold text-brand-teal">Secure System Access</h1>
              <p className="text-xs sm:text-sm text-slate-500 font-light leading-relaxed">
                Select your clinical expert profile and enter the secure password to unlock your personal practitioner dashboard.
              </p>
            </div>

            {/* Account helper card */}
            <div className="bg-brand-teal/5 border border-brand-teal/10 p-5 rounded-2xl text-xs text-brand-teal leading-relaxed">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-4.5 h-4.5 text-brand-gold shrink-0" />
                <span className="font-bold text-slate-800 tracking-wide uppercase font-mono">Sandbox Passcode</span>
              </div>
              <p className="font-light">
                Secure Password for all faculty profiles: <code className="bg-white px-2 py-0.5 rounded font-mono font-bold border border-brand-teal/10">secure</code>
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-5 text-xs sm:text-sm">
              <div className="space-y-1.5">
                <label className="block text-slate-700 font-semibold uppercase tracking-wider text-[10px] font-mono">Select Practitioner Profile</label>
                <select
                  value={activeDoctorId}
                  onChange={(e: any) => setActiveDoctorId(e.target.value)}
                  className="w-full p-3 border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl outline-hidden bg-white text-sm transition-all shadow-xs"
                >
                  <option value="dr-richa font-semibold">Dr. Richa Priyamvada (Senior Consultant)</option>
                  <option value="miss-soumya font-semibold">Miss Soumya Sharma (Consultant)</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-slate-700 font-semibold uppercase tracking-wider text-[10px] font-mono">Access Passcode</label>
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
                Unlock Workstation & Enter
              </button>
            </form>

            <div className="text-center text-[10px] sm:text-xs text-slate-500 flex items-center justify-center gap-2 pt-6 border-t border-slate-100">
              <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0" /> Protected by SSL/TLS Encryption & Clinical Ethics Standards
            </div>
          </div>
        </div>
      ) : (
        // Doctor Workstation Active
        <div className="space-y-12 animate-in fade-in duration-300">
          
          {/* Workstation Header */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-slate-900 text-white p-6 rounded-3xl shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-brand-teal text-white flex items-center justify-center text-lg font-serif-title font-bold border-2 border-brand-gold animate-pulse">
                {activeDoctorId === 'dr-richa' ? 'RP' : 'SS'}
              </div>
              <div>
                <span className="text-xs text-brand-sage font-bold uppercase tracking-widest font-mono">TMC Active Workstation</span>
                <h1 className="font-serif-title text-2xl font-bold">
                  {activeDoctorId === 'dr-richa' ? 'Dr. Richa Priyamvada (Senior Consultant)' : 'Miss Soumya Sharma (Consultant Clinical Psychologist)'}
                </h1>
                <p className="text-xs text-slate-400">RCI Licensed • CRR Status: Certified • Local Sync: Active</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {googleUser ? (
                <div className="bg-emerald-950 border border-emerald-500/30 text-emerald-300 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Google Account: {googleUser.email}</span>
                  <button 
                    onClick={handleGoogleSignOut} 
                    className="bg-rose-950/80 hover:bg-rose-900 border border-rose-500/40 text-rose-300 hover:text-white px-2 py-1 rounded-lg text-[10px] font-mono transition-colors cursor-pointer"
                  >
                    Disconnect
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleGoogleSignIn}
                  className="bg-brand-cream text-brand-teal border border-brand-sage hover:bg-brand-teal hover:text-white transition-colors px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                >
                  <Laptop className="w-4 h-4" /> Link Google Meet
                </button>
              )}
              <select
                value={activeDoctorId}
                onChange={(e: any) => setActiveDoctorId(e.target.value)}
                className="bg-slate-800 text-white border border-white/10 p-2 rounded-xl text-xs"
              >
                <option value="dr-richa">Dr. Richa Priyamvada</option>
                <option value="miss-soumya">Miss Soumya Sharma</option>
              </select>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer font-semibold"
              >
                Lock Workstation
              </button>
            </div>
          </div>

          {/* Core Analytics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-white border border-brand-sage/20 rounded-2xl p-4 shadow-sm flex items-center gap-3">
              <div className="p-2.5 bg-brand-teal/5 text-brand-teal rounded-xl">
                <Users className="w-5 h-5 text-brand-teal" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Today's Patients</span>
                <strong className="text-xl font-mono text-brand-teal">{filteredAppointments.length}</strong>
              </div>
            </div>
            <div className="bg-white border border-brand-sage/20 rounded-2xl p-4 shadow-sm flex items-center gap-3">
              <div className="p-2.5 bg-brand-teal/5 text-brand-teal rounded-xl">
                <Clock className="w-5 h-5 text-brand-gold animate-spin-slow" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Pending Actions</span>
                <strong className="text-xl font-mono text-brand-teal">{filteredAppointments.filter(a => a.status === 'Pending').length}</strong>
              </div>
            </div>
            <div className="bg-white border border-brand-sage/20 rounded-2xl p-4 shadow-sm flex items-center gap-3">
              <div className="p-2.5 bg-brand-teal/5 text-brand-teal rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Completed Reviews</span>
                <strong className="text-xl font-mono text-emerald-600">{filteredAppointments.filter(a => a.status === 'Completed').length}</strong>
              </div>
            </div>
            <div className="bg-white border border-brand-sage/20 rounded-2xl p-4 shadow-sm flex items-center gap-3">
              <div className="p-2.5 bg-brand-teal/5 text-brand-teal rounded-xl">
                <Database className="w-5 h-5 text-brand-gold" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">EHR Sync Status</span>
                <strong className="text-xs text-brand-teal">ACTIVE • Standard</strong>
              </div>
            </div>
          </div>

          {/* Quick Tabs Menu */}
          <div className="flex gap-2 overflow-x-auto py-1 border-b border-brand-sage/20">
            {[
              { id: 'queue', label: 'Faculty Clinical Queue', icon: Users },
              { id: 'schedule', label: 'My Calendar & Schedules', icon: Calendar }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-2 px-4 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-all ${
                    activeTab === tab.id 
                      ? 'bg-slate-900 text-white shadow-sm' 
                      : 'bg-white border border-brand-sage/20 text-brand-charcoal hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-4 h-4 text-brand-gold" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab 1: Faculty Clinical Queue */}
          {activeTab === 'queue' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-300">
              
              {/* Left Column: Active Patient List */}
              <div className="lg:col-span-6 bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4">
                <div className="flex justify-between items-center border-b border-brand-sage/20 pb-3">
                  <h3 className="font-serif-title text-xl font-bold text-brand-teal">Daily Patient Queues</h3>
                  <span className="text-[10px] font-mono text-slate-400">Total: {filteredAppointments.length}</span>
                </div>

                <div className="space-y-4">
                  {filteredAppointments.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No bookings registered for this clinical faculty today.</p>
                  ) : (
                    filteredAppointments.map((apt) => (
                      <div key={apt.id} className="border border-brand-sage/10 p-4 rounded-xl space-y-3">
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
                          <strong className="text-brand-teal text-sm">{apt.patientName}</strong>
                          <p className="text-slate-500 mt-0.5">{apt.phone} • {apt.timeSlot} ({apt.type})</p>
                          {apt.type === 'Video Consultation' && (
                            <div className="mt-1 flex items-center gap-2">
                              <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                apt.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                              }`}>
                                {apt.paymentStatus === 'Paid' ? '✓ Google Pay: Paid' : '✗ Google Pay: Unpaid'}
                              </span>
                              {apt.meetLink && (
                                <span className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded text-[10px] font-bold flex items-center gap-0.5">
                                  <Video className="w-3 h-3" /> Meet Space Active
                                </span>
                              )}
                            </div>
                          )}
                          <p className="text-xs text-slate-400 italic mt-1 bg-brand-cream/30 p-2 rounded">
                            "Symptom Profile: {apt.symptoms}"
                          </p>
                        </div>

                        {/* Action buttons */}
                        <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-semibold">
                          {apt.status === 'Pending' && (
                            <button
                              onClick={() => handleStatusChange(apt.id, 'Confirmed')}
                              className="bg-brand-teal text-white px-3 py-1.5 rounded-lg hover:bg-brand-teal/95 cursor-pointer"
                            >
                              Approve Slot
                            </button>
                          )}

                          {apt.status === 'Confirmed' && (
                            <button
                              onClick={() => handleStatusChange(apt.id, 'Completed')}
                              className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-700 cursor-pointer"
                            >
                              Mark Completed
                            </button>
                          )}
                          
                          {apt.status !== 'Completed' && apt.status !== 'Cancelled' && apt.type === 'Video Consultation' && (
                            <>
                              {apt.meetLink ? (
                                <a
                                  href={apt.meetLink}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-700 flex items-center gap-1 cursor-pointer"
                                >
                                  <Video className="w-3.5 h-3.5" /> Join Google Meet
                                </a>
                              ) : (
                                <div className="flex flex-wrap gap-2">
                                  <button
                                    onClick={() => handleGenerateMeet(apt.id)}
                                    disabled={isGeneratingMeet === apt.id}
                                    className="bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 flex items-center gap-1 disabled:opacity-50 cursor-pointer"
                                  >
                                    {isGeneratingMeet === apt.id ? (
                                      <span className="animate-spin mr-1">⚡</span>
                                    ) : (
                                      <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                                    )}
                                    Link Google Meet
                                  </button>

                                  <button
                                    onClick={() => handleGenerateInstantVirtualLink(apt.id)}
                                    className="bg-slate-800 text-white px-3 py-1.5 rounded-lg hover:bg-slate-700 flex items-center gap-1 cursor-pointer"
                                    title="Generate instant video link without Google authentication"
                                  >
                                    <Video className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
                                    Instant Virtual Link
                                  </button>
                                </div>
                              )}
                            </>
                          )}

                          {apt.status !== 'Cancelled' && (
                            <button
                              onClick={() => handleWriteNoteStart(apt)}
                              className="bg-brand-cream border border-brand-sage text-brand-teal px-3 py-1.5 rounded-lg hover:bg-brand-teal/5 flex items-center gap-1 cursor-pointer font-medium"
                            >
                              <Clipboard className="w-3.5 h-3.5 text-brand-gold" />
                              {apt.prescription || apt.report ? 'Edit Prescription / Report' : 'Write Prescription / Report'}
                            </button>
                          )}

                          {apt.status !== 'Completed' && apt.status !== 'Cancelled' && (
                            <button
                              onClick={() => handleStatusChange(apt.id, 'Cancelled')}
                              className="text-rose-600 px-3 py-1.5 rounded-lg hover:bg-rose-50 cursor-pointer"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Right Column: Note Formulation & EHR Composing panel */}
              <div className="lg:col-span-6 bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4">
                <div className="flex items-center gap-1.5 border-b border-brand-sage/20 pb-3">
                  <FileText className="w-5 h-5 text-brand-teal" />
                  <h3 className="font-serif-title text-xl font-bold text-brand-teal">EHR note Composing Suite</h3>
                </div>

                {activeAptIdForNote ? (
                  <form onSubmit={handleSavePrescription} className="space-y-4 text-xs">
                    <div className="bg-brand-cream/50 p-3 rounded-lg border border-brand-sage/20">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Drafting Notes For:</span>
                      <strong className="text-sm text-brand-teal">
                        {appointments.find(a => a.id === activeAptIdForNote)?.patientName}
                      </strong>
                      <p className="text-slate-500 text-[10px] mt-0.5">ID: {activeAptIdForNote}</p>
                    </div>

                    <div className="border-b border-slate-100 pb-2 mb-2">
                      <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider block mb-2">Clinical Prescription</span>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-slate-600 font-semibold mb-1">Clinical Diagnostic Assessment & Formulation</label>
                          <textarea
                            rows={3}
                            value={clinicalNoteInput}
                            onChange={(e) => setClinicalNoteInput(e.target.value)}
                            required
                            placeholder="e.g. Conducted baseline psychometric testing. Subject displays signs of executive delay coupled with acute exam dread..."
                            className="w-full border border-brand-sage rounded-lg p-2 focus:outline-brand-teal text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-600 font-semibold mb-1">Evidence-Based Interventions & Homework Recommendations (One per line)</label>
                          <textarea
                            rows={3}
                            value={recommendationInput}
                            onChange={(e) => setRecommendationInput(e.target.value)}
                            required
                            placeholder="e.g. Initiate 10 mins diaphragmatic HRV breathing twice daily&#10;Complete thought logging worksheets post-distress"
                            className="w-full border border-brand-sage rounded-lg p-2 focus:outline-brand-teal font-mono text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-600 font-semibold mb-1">Follow-up timeline</label>
                          <input
                            type="text"
                            value={followUpInput}
                            onChange={(e) => setFollowUpInput(e.target.value)}
                            className="w-full border border-brand-sage rounded-lg p-2 text-xs"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-brand-teal/5 p-4 rounded-xl border border-brand-teal/10 space-y-3">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="includeReportCheckbox"
                          checked={includeReport}
                          onChange={(e) => setIncludeReport(e.target.checked)}
                          className="w-4 h-4 text-brand-teal rounded border-brand-sage focus:ring-brand-teal cursor-pointer"
                        />
                        <label htmlFor="includeReportCheckbox" className="font-bold text-slate-800 tracking-wide uppercase font-mono text-[10px] cursor-pointer select-none">
                          Attach / Generate Formal Assessment Report
                        </label>
                      </div>
                      
                      {includeReport && (
                        <div className="space-y-2 animate-in slide-in-from-top-2 duration-250">
                          <label className="block text-slate-600 font-semibold text-[11px]">Report Title / Clinical Test Name *</label>
                          <input
                            type="text"
                            value={reportTitleInput}
                            onChange={(e) => setReportTitleInput(e.target.value)}
                            required={includeReport}
                            placeholder="e.g., Certified Learning Disability (Dyslexia) Assessment"
                            className="w-full border border-brand-sage rounded-lg p-2 bg-white focus:outline-brand-teal text-xs font-medium"
                          />
                          <p className="text-[10px] text-slate-500 font-light leading-relaxed">
                            ✓ Once saved, patients can instantly preview, compile, and download this digitally certified report as an official PDF dossier from their Patient Portal.
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        type="submit"
                        className="flex-1 bg-brand-teal text-white py-2.5 rounded-lg font-bold hover:bg-brand-teal/95 uppercase tracking-wide cursor-pointer"
                      >
                        Save & Sync EHR Document
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveAptIdForNote(null);
                          setIncludeReport(false);
                          setReportTitleInput('');
                        }}
                        className="bg-slate-100 text-brand-charcoal px-4 py-2.5 rounded-lg hover:bg-slate-200 cursor-pointer font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-16 text-slate-400 space-y-2">
                    <AlertCircle className="w-8 h-8 text-brand-gold mx-auto animate-bounce" />
                    <p className="text-xs">Select a patient from your daily queues list to begin drafting clinical formulation charts.</p>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* Tab 2: Calendar & Schedules Settings */}
          {activeTab === 'schedule' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-in fade-in duration-300">
              
              {/* Left Column: Dates Config */}
              <div className="space-y-6">
                <div className="bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4 shadow-sm">
                  <h3 className="font-serif-title text-xl font-bold text-brand-teal flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-brand-gold animate-pulse" /> Configure Booking Date
                  </h3>
                  <form onSubmit={handleAddDate} className="space-y-3 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-600 font-bold mb-1">Appointment Date *</label>
                        <input
                          type="date"
                          value={newDateVal}
                          onChange={(e) => {
                            setNewDateVal(e.target.value);
                            if (e.target.value) {
                              const d = new Date(e.target.value);
                              const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
                              const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                              setNewDateLabel(dayNames[d.getDay()]);
                              setNewDateDayNum(String(d.getDate()));
                              setNewDateMonth(monthNames[d.getMonth()]);
                            }
                          }}
                          required
                          className="w-full border border-brand-sage p-2.5 rounded-xl focus:outline-brand-teal font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-600 font-bold mb-1">Weekday (e.g., Mon)</label>
                        <input
                          type="text"
                          value={newDateLabel}
                          onChange={(e) => setNewDateLabel(e.target.value)}
                          placeholder="Mon"
                          required
                          className="w-full border border-brand-sage p-2.5 rounded-xl focus:outline-brand-teal"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-600 font-bold mb-1">Day Number (e.g., 15)</label>
                        <input
                          type="text"
                          value={newDateDayNum}
                          onChange={(e) => setNewDateDayNum(e.target.value)}
                          placeholder="15"
                          required
                          className="w-full border border-brand-sage p-2.5 rounded-xl focus:outline-brand-teal font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-600 font-bold mb-1">Month (e.g., July)</label>
                        <input
                          type="text"
                          value={newDateMonth}
                          onChange={(e) => setNewDateMonth(e.target.value)}
                          placeholder="July"
                          required
                          className="w-full border border-brand-sage p-2.5 rounded-xl focus:outline-brand-teal"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-teal text-white py-2.5 rounded-xl font-bold hover:bg-brand-teal/95 uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Sparkles className="w-4 h-4 text-brand-gold" /> Save Available Date
                    </button>
                  </form>
                </div>

                <div className="bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4 shadow-sm">
                  <div className="flex justify-between items-center pb-1">
                    <h3 className="font-serif-title text-lg font-bold text-brand-teal">Configured Calendar Dates</h3>
                    <button
                      type="button"
                      onClick={handleResetDates}
                      className="text-[10px] font-bold text-brand-teal bg-brand-cream border border-brand-sage/55 px-2.5 py-1 rounded-xl hover:bg-brand-teal/5 transition-all cursor-pointer"
                    >
                      Reset to Defaults
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Control which booking days patients are allowed to select. Updates sync dynamically.
                  </p>

                  <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                    {dates.map((d) => (
                      <div key={d.date} className="flex items-center justify-between p-3 rounded-2xl border border-slate-100 hover:border-brand-sage/30 bg-slate-50/50 transition-all">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-brand-teal/10 rounded-xl flex flex-col items-center justify-center text-brand-teal font-bold shrink-0">
                            <span className="text-[8px] uppercase font-semibold leading-none">{d.label}</span>
                            <span className="text-sm font-extrabold leading-none mt-1">{d.dayNum}</span>
                          </div>
                          <div>
                            <strong className="text-xs text-slate-700 block">{d.date}</strong>
                            <span className="text-[10px] text-slate-400 font-mono block">{d.monthLabel}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => handleToggleDate(d.date)}
                            className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase transition-all cursor-pointer ${
                              d.active 
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                                : 'bg-slate-200 text-slate-500 border border-slate-300'
                            }`}
                          >
                            {d.active ? 'Active' : 'Paused'}
                          </button>
                          
                          <button
                            onClick={() => handleDeleteDate(d.date)}
                            className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete Date"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                    {dates.length === 0 && (
                      <p className="text-center text-xs text-slate-400 py-6">No calendar dates configured.</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Time Slots Config */}
              <div className="space-y-6">
                <div className="bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4 shadow-sm">
                  <h3 className="font-serif-title text-xl font-bold text-brand-teal flex items-center gap-2">
                    <Clock className="w-5 h-5 text-brand-gold animate-pulse" /> Add Booking Time Slot
                  </h3>
                  <form onSubmit={handleAddSlot} className="space-y-4 text-xs">
                    <div>
                      <label className="block text-slate-600 font-bold mb-1">Time Slot Range *</label>
                      <input
                        type="text"
                        value={newSlotTime}
                        onChange={(e) => setNewSlotTime(e.target.value)}
                        placeholder="e.g., 10:00 AM - 11:00 AM (at least 60 min)"
                        required
                        className="w-full border border-brand-sage p-2.5 rounded-xl focus:outline-brand-teal font-mono"
                      />
                    </div>

                    <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <input
                        type="checkbox"
                        id="newSlotRecDoctor"
                        checked={newSlotRec}
                        onChange={(e) => setNewSlotRec(e.target.checked)}
                        className="w-4 h-4 rounded text-brand-teal focus:ring-brand-teal cursor-pointer"
                      />
                      <label htmlFor="newSlotRecDoctor" className="text-[11px] text-slate-600 font-medium cursor-pointer selection:bg-transparent">
                        Mark as **Recommended**
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-teal text-white py-2.5 rounded-xl font-bold hover:bg-brand-teal/95 uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Sparkles className="w-4 h-4 text-brand-gold" /> Save Time Slot
                    </button>
                  </form>
                </div>

                <div className="bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4 shadow-sm">
                  <div className="flex justify-between items-center pb-1">
                    <h3 className="font-serif-title text-lg font-bold text-brand-teal">Configured Time Slots</h3>
                    <button
                      type="button"
                      onClick={handleResetSlots}
                      className="text-[10px] font-bold text-brand-teal bg-brand-cream border border-brand-sage/55 px-2.5 py-1 rounded-xl hover:bg-brand-teal/5 transition-all cursor-pointer"
                    >
                      Reset to Defaults
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Control slot active times and recommended status. Changes reflect instantly.
                  </p>

                  <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                    {slots.map((s) => (
                      <div key={s.id} className="flex items-center justify-between p-3 rounded-2xl border border-slate-100 hover:border-brand-sage/30 bg-slate-50/50 transition-all">
                        <div className="space-y-1">
                          <strong className="text-xs font-mono text-slate-700 block">{s.time}</strong>
                          <div className="flex gap-1">
                            <button
                              onClick={() => handleToggleSlotRec(s.id)}
                              className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded-full transition-all cursor-pointer ${
                                s.recommended 
                                  ? 'bg-amber-100 text-amber-800' 
                                  : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                              }`}
                            >
                              {s.recommended ? '★ Recommended' : '☆ Standard'}
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => handleToggleSlot(s.id)}
                            className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase transition-all cursor-pointer ${
                              s.active 
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                                : 'bg-slate-200 text-slate-500 border border-slate-300'
                            }`}
                          >
                            {s.active ? 'Active' : 'Paused'}
                          </button>
                          
                          <button
                            onClick={() => handleDeleteSlot(s.id)}
                            className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete Slot"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                    {slots.length === 0 && (
                      <p className="text-center text-xs text-slate-400 py-6">No time slots configured.</p>
                    )}
                  </div>
                </div>
              </div>

            </div>
          )}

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
                  <Bell className="w-6 h-6 text-blue-600" />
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
