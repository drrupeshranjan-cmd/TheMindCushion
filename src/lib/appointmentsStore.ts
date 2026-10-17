import { Appointment } from '../types';

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-101',
    patientName: 'Anand Sen',
    email: 'patient@tmc.com',
    phone: '+91 91114 55502',
    expertId: 'dr-richa',
    date: '2026-07-15',
    timeSlot: '11:00 AM - 12:00 PM',
    status: 'Confirmed',
    type: 'In-Person',
    clinicCategory: 'Neuropsychology & Stroke Rehab',
    symptoms: 'Mild concentration failure and memory lapse after recent minor concussion.',
    intakeAnswers: [
      { question: 'Recent head injury or neurological event?', answer: 'Yes, fell from a scooter 2 weeks ago' },
      { question: 'Primary memory or attention symptoms?', answer: 'Difficulty recalling names and sustaining focus on spreadsheets' },
      { question: 'Experiencing sleep disturbances or chronic fatigue?', answer: 'Trouble falling asleep due to head soreness' }
    ]
  },
  {
    id: 'apt-102',
    patientName: 'Anand Sen',
    email: 'patient@tmc.com',
    phone: '+91 91114 55502',
    expertId: 'miss-soumya',
    date: '2026-06-20',
    timeSlot: '04:00 PM - 05:00 PM',
    status: 'Completed',
    type: 'Video Consultation',
    clinicCategory: 'Cognitive Psychotherapy & ERP Suite',
    symptoms: 'Exam-related performance anxiety and sleep disturbances.',
    prescription: {
      date: '2026-06-20',
      notes: 'Standardized GAD-7 screening showed mild stress triggers. No pathological indications.',
      recommendations: [
        'Initiate 10 minutes Resonance HRV breathing at 5.5 breaths/min twice daily.',
        'Maintain a visual screen-time log; implement 1-hour screen cutoff before sleep.',
        'Read TMC blog guides on Obsessional thought ERP constructs.'
      ],
      followUp: 'Follow up in 30 days or as needed.'
    },
    report: {
      id: 'rep-889',
      title: 'Standardized Stress Audit & Aptitude Report',
      date: '2026-06-20',
      downloadUrl: '#'
    },
    intakeAnswers: [
      { question: 'Main psychological or behavioral triggers?', answer: 'Approaching final exams' },
      { question: 'Physical signs of distress?', answer: 'Sweaty palms, elevated heart rate, insomnia' }
    ]
  },
  {
    id: 'apt-103',
    patientName: 'Vikram Aditya',
    email: 'vikram@gmail.com',
    phone: '+91 91114 99002',
    expertId: 'dr-richa',
    date: '2026-07-11',
    timeSlot: '02:00 PM - 03:00 PM',
    status: 'Pending',
    type: 'Video Consultation',
    clinicCategory: 'Neuropsychology & Stroke Rehab',
    symptoms: 'Experiencing chronic migraine and intense somatic stress triggers. Requesting EMG biofeedback.',
    intakeAnswers: [
      { question: 'Duration of chronic somatic triggers?', answer: 'Over 6 months' },
      { question: 'Consulted any other medical specialists?', answer: 'Yes, a local neurologist who ruled out structural lesions' }
    ]
  },
  {
    id: 'apt-104',
    patientName: 'Kavita Mishra',
    email: 'kavita@yahoo.co.in',
    phone: '+91 75524 88902',
    expertId: 'dr-richa',
    date: '2026-07-09',
    timeSlot: '05:00 PM - 06:00 PM',
    status: 'Completed',
    type: 'In-Person',
    clinicCategory: 'Cognitive Psychotherapy & ERP Suite',
    symptoms: 'Obsessional symmetry anxiety; seeking ERP therapy protocol.',
    prescription: {
      date: '2026-07-09',
      notes: 'Symptom focus: OCD handwash loops. Administered initial ERP hierarchical scale.',
      recommendations: [
        'Attempt 5-minute delayed wash cycles post garbage-bag contact.',
        'Complete daily thought log metrics.'
      ],
      followUp: 'Next clinical follow-up scheduled for 2026-07-20.'
    },
    intakeAnswers: [
      { question: 'Type of obsessional thoughts?', answer: 'Fear of contamination and need for symmetry' },
      { question: 'Compulsive behaviors?', answer: 'Hand washing 20+ times a day' }
    ]
  }
];

export function getAppointments(): Appointment[] {
  const data = localStorage.getItem('tmc_appointments');
  if (!data) {
    localStorage.setItem('tmc_appointments', JSON.stringify(INITIAL_APPOINTMENTS));
    return INITIAL_APPOINTMENTS;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return INITIAL_APPOINTMENTS;
  }
}

export function saveAppointments(appointments: Appointment[]): void {
  localStorage.setItem('tmc_appointments', JSON.stringify(appointments));
  // Disseminate event for cross-component synchrony
  window.dispatchEvent(new Event('tmc_appointments_updated'));
}

export function addAppointment(
  apt: Omit<Appointment, 'id' | 'status'> & Partial<Pick<Appointment, 'id' | 'status'>>
): Appointment {
  const list = getAppointments();
  const newApt: Appointment = {
    ...apt,
    id: apt.id || `apt-${Date.now()}`,
    status: apt.status || 'Pending'
  };
  const updated = [newApt, ...list];
  saveAppointments(updated);
  return newApt;
}

export function updateAppointmentStatus(id: string, status: Appointment['status']): void {
  const list = getAppointments();
  const updated = list.map(a => a.id === id ? { ...a, status } : a);
  saveAppointments(updated);
}

export function updateAppointmentPrescription(
  id: string, 
  prescription: Appointment['prescription']
): void {
  const list = getAppointments();
  const updated = list.map(a => a.id === id ? { ...a, prescription, status: 'Completed' as const } : a);
  saveAppointments(updated);
}

export function updateAppointmentPrescriptionAndReport(
  id: string,
  prescription: Appointment['prescription'],
  report: Appointment['report'] | null
): void {
  const list = getAppointments();
  const updated = list.map(a => {
    if (a.id === id) {
      return {
        ...a,
        prescription,
        report: report || undefined,
        status: 'Completed' as const
      };
    }
    return a;
  });
  saveAppointments(updated);
}

export function updateAppointmentPayment(
  id: string,
  paymentStatus: 'Unpaid' | 'Paid',
  paymentId?: string
): void {
  const list = getAppointments();
  const updated = list.map(a => a.id === id ? { ...a, paymentStatus, paymentId } : a);
  saveAppointments(updated);
}

export function updateAppointmentMeetLink(
  id: string,
  meetLink: string
): void {
  const list = getAppointments();
  const updated = list.map(a => a.id === id ? { ...a, meetLink } : a);
  saveAppointments(updated);
}

export interface AvailableDate {
  date: string;
  label: string;
  dayNum: string;
  monthLabel: string;
  active: boolean;
}

export interface AvailableTimeSlot {
  id: string;
  time: string;
  recommended: boolean;
  active: boolean;
}

const DEFAULT_AVAILABLE_DATES: AvailableDate[] = [
  { date: '2026-07-13', label: 'Mon', dayNum: '13', monthLabel: 'July', active: true },
  { date: '2026-07-14', label: 'Tue', dayNum: '14', monthLabel: 'July', active: true },
  { date: '2026-07-15', label: 'Wed', dayNum: '15', monthLabel: 'July', active: true },
  { date: '2026-07-16', label: 'Thu', dayNum: '16', monthLabel: 'July', active: true },
  { date: '2026-07-17', label: 'Fri', dayNum: '17', monthLabel: 'July', active: true },
  { date: '2026-07-18', label: 'Sat', dayNum: '18', monthLabel: 'July', active: true }
];

const DEFAULT_TIME_SLOTS: AvailableTimeSlot[] = [
  { id: 'slot-1', time: '11:00 AM - 12:00 PM', recommended: true, active: true },
  { id: 'slot-2', time: '12:00 PM - 01:00 PM', recommended: false, active: true },
  { id: 'slot-3', time: '02:00 PM - 03:00 PM', recommended: false, active: true },
  { id: 'slot-4', time: '04:00 PM - 05:00 PM', recommended: true, active: true },
  { id: 'slot-5', time: '05:00 PM - 06:00 PM', recommended: false, active: true }
];

export function getAvailableDates(expertId?: string): AvailableDate[] {
  const key = expertId ? `tmc_available_dates_${expertId}` : 'tmc_available_dates';
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(DEFAULT_AVAILABLE_DATES));
    return DEFAULT_AVAILABLE_DATES;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return DEFAULT_AVAILABLE_DATES;
  }
}

export function saveAvailableDates(dates: AvailableDate[], expertId?: string): void {
  const key = expertId ? `tmc_available_dates_${expertId}` : 'tmc_available_dates';
  localStorage.setItem(key, JSON.stringify(dates));
  window.dispatchEvent(new Event('tmc_appointments_updated'));
}

export function getAvailableTimeSlots(expertId?: string): AvailableTimeSlot[] {
  const key = expertId ? `tmc_available_slots_${expertId}` : 'tmc_available_slots';
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(DEFAULT_TIME_SLOTS));
    return DEFAULT_TIME_SLOTS;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return DEFAULT_TIME_SLOTS;
  }
}

export function saveAvailableTimeSlots(slots: AvailableTimeSlot[], expertId?: string): void {
  const key = expertId ? `tmc_available_slots_${expertId}` : 'tmc_available_slots';
  localStorage.setItem(key, JSON.stringify(slots));
  window.dispatchEvent(new Event('tmc_appointments_updated'));
}

