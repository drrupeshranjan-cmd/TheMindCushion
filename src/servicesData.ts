import { 
  BrainCircuit, 
  FileSpreadsheet, 
  Brain, 
  Dumbbell, 
  Award, 
  Gauge, 
  Fingerprint, 
  Users, 
  Baby, 
  Building2, 
  ShieldCheck, 
  Briefcase, 
  HeartPulse, 
  Sparkles,
  Shield,
  Activity
} from 'lucide-react';

export interface ServiceItem {
  id: string;
  name: string;
  startingPrice: number; // 0 for custom/corporate
  priceFormatted: string;
  duration: string;
  modes: string[];
  subServices: string[];
  description: string;
  iconName: string;
  importantNotice?: string;
  paymentRequired: boolean;
}

export interface PremiumPackage {
  id: string;
  name: string;
  price: number;
  priceFormatted: string;
  includes: string[];
  description: string;
  iconName: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'psychotherapy',
    name: 'Psychotherapy',
    startingPrice: 3000,
    priceFormatted: '₹3,000 / Session',
    duration: '60 Minutes',
    modes: ['Online', 'In-Person'],
    subServices: [
      'Cognitive Behaviour Therapy (CBT)',
      'Dialectical Behaviour Therapy (DBT)',
      'Meta Cognitive Therapy',
      'Behaviour Therapy & Modification',
      'Acceptance & Commitment Therapy (ACT)',
      'Mindfulness-Based Cognitive Therapy',
      'Schema Focused Therapy',
      'Exposure & Response Prevention (ERP)',
      'Supportive & Insight-Oriented Psychotherapy',
      'Stress & Relaxation Management'
    ],
    description: 'Evidence-based psychological interventions for emotional, behavioural and psychiatric disorders.',
    iconName: 'BrainCircuit',
    paymentRequired: true
  },
  {
    id: 'psychological-assessment',
    name: 'Psychological Evaluation / Assessment',
    startingPrice: 7500,
    priceFormatted: '₹7,500',
    duration: '3–4 Hours Minimum',
    modes: ['In-Person Only'],
    subServices: [
      'Diagnostic Confirmation & Clarification',
      'Detailed Psychological Formulation',
      'In-Depth Clinical Interview',
      'Standardized Psychological Test Battery',
      'Structured Behavioural Observation',
      'Comprehensive Clinical Report'
    ],
    description: 'In-depth clinical diagnostic profile for confirming diagnoses and tailoring specific psychiatric or psychological formulations.',
    iconName: 'FileSpreadsheet',
    paymentRequired: true
  },
  {
    id: 'neuropsychological-assessment',
    name: 'Neuropsychological Assessment',
    startingPrice: 7500,
    priceFormatted: '₹7,500',
    duration: '3–4 Hours',
    modes: ['In-Person Only'],
    subServices: [
      'Memory Retention & Recall Diagnostics',
      'Attentional & Vigilance Profiling',
      'Executive Functions & Problem Solving',
      'Language, Speech & Communication Flow',
      'Visuospatial & Constructional Skills',
      'Information Processing Speed Metrics',
      'Certified Clinical Neuropsychological Report'
    ],
    description: 'Comprehensive mapping of brain-behavior relationships post-stroke, TBI, or for dementia and memory profiling.',
    iconName: 'Brain',
    paymentRequired: true
  },
  {
    id: 'cognitive-retraining',
    name: 'Cognitive Retraining',
    startingPrice: 3000,
    priceFormatted: '₹3,000 / Session',
    duration: '60 Minutes',
    modes: ['Online', 'In-Person'],
    subServices: [
      'Targeted Memory Retraining & Drills',
      'Attentional Focus & Sustained Attention Exercises',
      'Executive Function & Planning Worksheets',
      'Brain Injury Rehabilitation Exercises',
      'Stroke Rehabilitation Cognitive Recovery',
      'Age-Related Cognitive Decline Maintenance'
    ],
    description: 'Structured therapeutic exercises designed to restore or maintain attention, memory, and executive function following brain insult.',
    iconName: 'Dumbbell',
    paymentRequired: true
  },
  {
    id: 'iq-assessment',
    name: 'IQ Assessment',
    startingPrice: 3000,
    priceFormatted: '₹3,000 (Initial Deposit)',
    duration: '1–2 Hours',
    modes: ['In-Person Only'],
    subServices: [
      'Standardized Intellectual Potential Testing',
      'Age-Appropriate IQ Battery (e.g. WISC/WAIS/Binet)',
      'Cognitive Strength & Deficit Profiling',
      'Academic or Clinical Placement Recommendations'
    ],
    description: 'Rigorous cognitive capacity measurement. Note: Price range varies from ₹1,500 to ₹5,000 depending on test select and client age.',
    iconName: 'Award',
    importantNotice: "The final fee depends on the type of IQ assessment, patient's age, referral purpose, and standardized test selected. If the online payment exceeds the final assessment cost, the remaining amount will be refunded to the original payment method. For cash payments, any excess amount will be refunded on the same day.",
    paymentRequired: true
  },
  {
    id: 'biofeedback',
    name: 'Biofeedback / Neurofeedback',
    startingPrice: 3500,
    priceFormatted: '₹3,500 / Session',
    duration: '45–60 Minutes',
    modes: ['In-Person Only'],
    subServices: [
      'HRV (Heart Rate Variability) Biofeedback',
      'EMG (Muscle Tension) Biofeedback',
      'Respiratory Mechanics & Breathing Regulation',
      'EEG Neurofeedback (Brainwave Entrainment)',
      'Autonomic Nervous System Stress Reduction',
      'Non-Pharmacological Relief for Migraine & Anxiety',
      'ADHD Attentional Peak Performance Training'
    ],
    description: 'Self-regulation training utilizing real-time monitoring of physiological signals to reverse chronic autonomic nervous system arousal.',
    iconName: 'Gauge',
    paymentRequired: true
  },
  {
    id: 'personality-assessment',
    name: 'Personality Assessment',
    startingPrice: 7000,
    priceFormatted: '₹7,000',
    duration: '3–4 Hours',
    modes: ['In-Person Only'],
    subServices: [
      'Minnesota Multiphasic Personality Inventory (MMPI)',
      'Millon Clinical Multiaxial Inventory (MCMI)',
      'Cattell\'s 16 Personality Factor (16PF) Profiling',
      'Standardized Projective Tests (Rorschach, TAT)',
      'Objective Clinical Personality Formulation & Report'
    ],
    description: 'Comprehensive evaluation of stable traits, coping style, defense mechanisms, and underlying clinical character structures.',
    iconName: 'Fingerprint',
    paymentRequired: true
  },
  {
    id: 'marital-therapy',
    name: 'Marital / Family / Relationship Therapy',
    startingPrice: 5000,
    priceFormatted: '₹5,000 / Session',
    duration: '60–90 Minutes',
    modes: ['Online', 'In-Person'],
    subServices: [
      'Couple & Relationship Conflict Resolution',
      'Marital Intimacy & Boundary Integration',
      'Systemic Family Dynamics & Communication Therapy',
      'Premarital Compatibility Audits & Counseling',
      'Separation, Divorce, or Co-Parenting Navigation'
    ],
    description: 'Systemic interventions addressing relational discord, emotional isolation, and communication blockages within family and couple units.',
    iconName: 'Users',
    paymentRequired: true
  },
  {
    id: 'other-assessments',
    name: 'Other Psychological Assessments',
    startingPrice: 4000,
    priceFormatted: '₹4,000',
    duration: '1–2 Hours',
    modes: ['In-Person Only'],
    subServices: [
      'Learning Disability & Dyslexia Profiling',
      'ADHD Attentional Audits & Focus Metrics',
      'Autism Spectrum Diagnostic Screening',
      'School Readiness & Academic Capability Audits',
      'Childhood Behaviour Problems Diagnostics',
      'Developmental Milestones Screening'
    ],
    description: 'Childhood developmental, attentional, and academic learning challenges evaluated via standardized international batteries.',
    iconName: 'Baby',
    paymentRequired: true
  },
  {
    id: 'corporate-wellness',
    name: 'Corporate Mental Health & EAP',
    startingPrice: 0,
    priceFormatted: 'Custom Pricing',
    duration: 'Based on Scope',
    modes: ['Online', 'In-Person'],
    subServices: [
      'Employee Assistance Program (EAP) Integrations',
      'Organizational Stress Audits & Climate Checks',
      'Executive Leadership Coaching & Stress Defense',
      'Executive Wellness Audits & Biofeedback Tracking',
      'Occupational Burnout Prevention & Interventions',
      'Interactive Corporate Wellness Workshops',
      'Mental Health Psychological Screenings'
    ],
    description: 'Bespoke corporate mental wellness consulting, diagnostic audits, and specialized leadership resilience programs.',
    iconName: 'Building2',
    paymentRequired: false
  }
];

export const PREMIUM_PACKAGES: PremiumPackage[] = [
  {
    id: 'mental-health-checkup',
    name: 'Mental Health Check-up Package',
    price: 3500,
    priceFormatted: '₹3,500',
    includes: [
      'Comprehensive Clinical Symptom Screening',
      'Basic Character & Personality Profile Mapping',
      'Autonomic Nervous Stress Level Assessment',
      '60-Minute Detailed Clinical Feedback Session'
    ],
    description: 'A comprehensive starter screen mapped across somatic, emotional, and social indicators to pinpoint stress anchors and cognitive blocks.',
    iconName: 'Shield'
  },
  {
    id: 'executive-wellness',
    name: 'Executive Wellness Package',
    price: 7500,
    priceFormatted: '₹7,500',
    includes: [
      'Autonomic Stress Response & Recovery Profile',
      'Clinical Sleep Quality & Architecture Audit',
      'Workplace Burnout Diagnostics & Matrix',
      '60-Min Executive Resilience Strategic Planning'
    ],
    description: 'Designed exclusively for corporate leaders to audit nervous system load, sleep quality, and construct bespoke physiological shielding.',
    iconName: 'Briefcase'
  },
  {
    id: 'child-development',
    name: 'Child Development Package',
    price: 8500,
    priceFormatted: '₹8,500',
    includes: [
      'Detailed Child Developmental Milestone Screening',
      'Standardized IQ & Cognitive Assessment',
      'Structured Behavioural Mapping & Observation',
      'Actionable Parent Guidance & Strategy Report'
    ],
    description: 'Integrated screening combining milestone metrics, mental capability tracking, and parental blueprint guidelines to optimize learning.',
    iconName: 'Baby'
  },
  {
    id: 'comprehensive-neuropsychology',
    name: 'Comprehensive Neuropsychology Package',
    price: 9500,
    priceFormatted: '₹9,500',
    includes: [
      '3-Hour Certified Neuropsychological Battery',
      'In-Depth Memory & Learning Assessment',
      'Executive Function & Planning Capacity Profile',
      'Clinical Neuropsychology Diagnosis & Report',
      '2 Included One-on-One Cognitive Retraining Sessions'
    ],
    description: 'Gold-standard brain-behavior mapping designed for detailed recovery tracks post-trauma, post-stroke, or cognitive decay.',
    iconName: 'BrainCircuit'
  },
  {
    id: 'senior-brain-health',
    name: 'Senior Citizen Brain Health Package',
    price: 6500,
    priceFormatted: '₹6,500',
    includes: [
      'Clinical Dementia & Cognitive Screening',
      'Focused Memory & Retention Evaluation',
      'Late-Life Depression & Mood Assessment',
      'Senior Citizen Brain Health Guide & Report'
    ],
    description: 'Gentle, scientifically certified cognitive assessment addressing memory slips, mood changes, and dementia risk in elder adults.',
    iconName: 'HeartPulse'
  }
];

export function getIconComponent(name: string) {
  switch (name) {
    case 'BrainCircuit': return BrainCircuit;
    case 'FileSpreadsheet': return FileSpreadsheet;
    case 'Brain': return Brain;
    case 'Dumbbell': return Dumbbell;
    case 'Award': return Award;
    case 'Gauge': return Gauge;
    case 'Fingerprint': return Fingerprint;
    case 'Users': return Users;
    case 'Baby': return Baby;
    case 'Building2': return Building2;
    case 'ShieldCheck': return ShieldCheck;
    case 'Briefcase': return Briefcase;
    case 'HeartPulse': return HeartPulse;
    case 'Sparkles': return Sparkles;
    case 'Shield': return Shield;
    case 'Activity': return Activity;
    default: return BrainCircuit;
  }
}
