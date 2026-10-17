export interface Qualification {
  degree: string;
  institution: string;
  year?: string;
}

export interface Publication {
  title: string;
  journal: string;
  year: string;
  link?: string;
}

export interface ExpertProfile {
  id: string;
  name: string;
  title: string;
  image: string;
  regNo: string; // RCI Registration Number
  experience: string;
  qualifications: Qualification[];
  biography: string;
  expertise: string[];
  awards: string[];
  publications: Publication[];
  memberships: string[];
  scholarLink?: string;
  orcidLink?: string;
}

export interface ClinicalService {
  id: string;
  title: string;
  icon: string;
  description: string;
  overview: string;
  symptoms: string[];
  treatment: string[];
  faqs: { question: string; answer: string }[];
}

export interface PsychologicalAssessment {
  id: string;
  name: string;
  icon: string;
  tagline: string;
  overview: string;
  targetAudience: string;
  symptomsAddressed: string[];
  process: string[];
  duration: string;
  deliveryType: string; // "In-Person" | "Online" | "Hybrid"
  faq: { question: string; answer: string }[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Mental Health' | 'Anxiety' | 'Depression' | 'OCD' | 'Child Psychology' | 'Neuropsychology' | 'Stress' | 'Relationships' | 'Research Updates';
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface Appointment {
  id: string;
  patientName: string;
  email: string;
  phone: string;
  expertId: string;
  date: string;
  timeSlot: string;
  serviceId?: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  type: 'In-Person' | 'Video Consultation';
  symptoms?: string;
  clinicCategory?: string;
  intakeAnswers?: { question: string; answer: string }[];
  prescription?: {
    date: string;
    notes: string;
    recommendations: string[];
    followUp: string;
  };
  report?: {
    id: string;
    title: string;
    date: string;
    downloadUrl: string;
  };
  meetLink?: string;
  paymentStatus?: 'Unpaid' | 'Paid';
  paymentId?: string;
}

export interface PsychologicalScreeningResult {
  id: string;
  date: string;
  type: string;
  scoreFeedback: string;
  clinicalRecommendation: string;
  keyInsights: string[];
  helpfulCopingStrategies: string[];
  recommendedAssessments: string[];
}

export interface PatientState {
  id: string;
  name: string;
  email: string;
  phone: string;
  appointments: Appointment[];
  screenings: PsychologicalScreeningResult[];
}
