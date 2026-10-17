export interface SubService {
  name: string;
  price: string;
  duration: string;
  shortDescription: string;
  suitableFor: ('Children' | 'Adults' | 'Senior Citizens')[];
  types: ('Assessment' | 'Therapy' | 'Rehabilitation' | 'Online' | 'Offline')[];
  clinicalIndications: string[];
  treatmentApproach: string;
  benefits: string[];
  faqs: { question: string; answer: string }[];
}

export interface ServiceCategory {
  id: string;
  code: string;
  title: string;
  icon: string;
  description: string;
  services: SubService[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'clinical-psychology',
    code: 'TMC-01',
    title: 'Clinical Psychology',
    icon: 'Brain',
    description: 'Expert diagnostics and scientific evidence-based psychotherapy for mood, anxiety, and complex personality distress.',
    services: [
      {
        name: 'Initial Psychological Consultation',
        price: '₹1500',
        duration: '60 min',
        shortDescription: 'In-depth clinical diagnostic interview to map symptoms, life history, and establish a scientific therapeutic trajectory.',
        suitableFor: ['Adults', 'Senior Citizens'],
        types: ['Assessment', 'Online', 'Offline'],
        clinicalIndications: ['Diagnostic ambiguity', 'Initial mental health screen', 'General psychological distress'],
        treatmentApproach: 'Structured Clinical Interview (SCID), biopsychosocial formulation, and clinical grading scales.',
        benefits: ['Accurate clinical formulation', 'Personalized treatment blueprint', 'Clear understanding of symptom progression'],
        faqs: [
          { question: 'What happens in the first consultation?', answer: 'Our registered Clinical Psychologist conducts a detailed exploration of your current concerns, emotional history, sleep, stress patterns, and maps out a customized therapeutic path.' },
          { question: 'Should I bring my past prescriptions?', answer: 'Yes, any previous medical records, prescriptions, or psychological testing reports are highly valuable.' }
        ]
      },
      {
        name: 'Follow-up Consultation',
        price: '₹1200',
        duration: '45 min',
        shortDescription: 'Standard session to monitor progress, review homework exercises, and calibrate therapeutic strategies.',
        suitableFor: ['Adults', 'Senior Citizens'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['Active treatment monitoring', 'Symptom maintenance', 'Ongoing guidance'],
        treatmentApproach: 'Dynamic review, goal validation, and cognitive restructuring homework checking.',
        benefits: ['Consistent therapeutic accountability', 'Sustained symptom reduction', 'Regular adjustment of coping strategies'],
        faqs: [
          { question: 'How frequently do I need follow-ups?', answer: 'Generally, weekly or bi-weekly sessions are recommended during the initial phases of therapy.' }
        ]
      },
      {
        name: 'Depression Therapy',
        price: '₹1800',
        duration: '50 min',
        shortDescription: 'Evidence-based cognitive restructuring and behavioral activation for major depressive disorder and dysthymia.',
        suitableFor: ['Adults', 'Senior Citizens'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['Anhedonia', 'Chronic low mood', 'Fatigue', 'Feelings of worthlessness'],
        treatmentApproach: 'Cognitive Behavioural Therapy (CBT) integrated with Behavioral Activation (BA) and relapse prevention.',
        benefits: ['Restored cognitive interest', 'Improved daily energy levels', 'Sustained positive mood shifts'],
        faqs: [
          { question: 'How long does depression therapy take to show results?', answer: 'Most clients begin experiencing measurable cognitive shifts and behavioral changes within 6 to 8 consistent sessions.' }
        ]
      },
      {
        name: 'Anxiety Disorder Treatment',
        price: '₹1800',
        duration: '50 min',
        shortDescription: 'Comprehensive management of generalized anxiety disorder, social anxiety, and phobias using CBT and mindfulness.',
        suitableFor: ['Children', 'Adults'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['Chronic worry', 'Somatic muscle tension', 'Avoidance behavior', 'Social anxiety'],
        treatmentApproach: 'Systematic desensitization, cognitive appraisal, and progressive muscle relaxation.',
        benefits: ['Reduced physical anxiety symptoms', 'Overcoming avoidance behaviors', 'Enhanced confidence in social settings'],
        faqs: [
          { question: 'Will I have to do exercises at home?', answer: 'Yes, anxiety management relies heavily on practice of breathing exercises and cognitive reappraisal logs outside the clinic.' }
        ]
      },
      {
        name: 'Panic Disorder Therapy',
        price: '₹1800',
        duration: '50 min',
        shortDescription: 'Focused therapy to deconstruct fear of panic attacks and eliminate physical somatic panic loops.',
        suitableFor: ['Adults'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['Palpitations', 'Hyperventilation', 'Fear of dying during panic', 'Agoraphobia'],
        treatmentApproach: 'Interoceptive exposure therapy, cognitive restructuring of somatic sensations, and abdominal breathing.',
        benefits: ['Immediate panic control toolkit', 'Restored ability to travel alone', 'Elimination of cardiac worry cycles'],
        faqs: [
          { question: 'What is interoceptive exposure?', answer: 'It is a safe, clinical technique where we gently simulate bodily sensations (like rapid breathing) to help your brain realize these sensations are not dangerous.' }
        ]
      },
      {
        name: 'Stress Management Therapy',
        price: '₹1800',
        duration: '50 min',
        shortDescription: 'Clinical burnout prevention and adaptive stress response engineering using stress inoculation protocols.',
        suitableFor: ['Adults'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['Burnout', 'Chronic irritability', 'Somatic headaches', 'Work stress'],
        treatmentApproach: 'Stress Inoculation Training (SIT), problem-focused coping, and physiological relaxation.',
        benefits: ['Improved work-life equilibrium', 'Decreased somatic distress', 'Adaptive cognitive resilience'],
        faqs: [
          { question: 'Is this only for corporate professionals?', answer: 'No, stress management is tailored for homemakers, caregivers, students, and anyone facing sustained high-demand environments.' }
        ]
      },
      {
        name: 'OCD Treatment (CBT + ERP)',
        price: '₹2200',
        duration: '60 min',
        shortDescription: 'Gold-standard therapeutic program using Exposure and Response Prevention (ERP) to disrupt obsessive compulsions.',
        suitableFor: ['Children', 'Adults'],
        types: ['Therapy', 'Offline'],
        clinicalIndications: ['Intrusive contamination fears', 'Checking compulsions', 'Symmetry obsessions', 'Rumination'],
        treatmentApproach: 'Exposure and Response Prevention (ERP) with hierarchy building and cognitive defusion.',
        benefits: ['Reduced compulsion frequency', 'Decreased emotional distress under triggers', 'Higher daily time-efficiency'],
        faqs: [
          { question: 'Why is ERP done mostly offline?', answer: 'Exposure and Response Prevention is highly intensive and often requires the physical clinical presence of a psychologist to support you during real-time triggers.' }
        ]
      },
      {
        name: 'Trauma & PTSD Therapy',
        price: '₹2200',
        duration: '60 min',
        shortDescription: 'Certified trauma-informed care and cognitive processing therapy for PTSD, early trauma, and critical incidents.',
        suitableFor: ['Adults'],
        types: ['Therapy', 'Offline'],
        clinicalIndications: ['Flashbacks', 'Hypervigilance', 'Nightmares', 'Early childhood abuse survivors'],
        treatmentApproach: 'Trauma-Focused CBT (TF-CBT), Cognitive Processing Therapy (CPT), and somatic stabilization.',
        benefits: ['Resolution of emotional numbness', 'Integration of traumatic memories', 'Reduced hypervigilance and startle responses'],
        faqs: [
          { question: 'Do I have to share every detail of my trauma immediately?', answer: 'No. The initial phases focus exclusively on building safety, grounding skills, and stabilizing your nervous system.' }
        ]
      },
      {
        name: 'Sleep Disorder Therapy',
        price: '₹1800',
        duration: '50 min',
        shortDescription: 'Cognitive Behavioural Therapy for Insomnia (CBT-I) to establish natural sleep architecture without chemical reliance.',
        suitableFor: ['Adults', 'Senior Citizens'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['Chronic insomnia', 'Sleep-onset delay', 'Frequent awakenings', 'Sleeping pill dependency'],
        treatmentApproach: 'Stimulus control therapy, sleep restriction, and cognitive hygiene remodeling.',
        benefits: ['Restored deep sleep efficiency', 'Decreased daytime sleepiness', 'Reduction/elimination of sleep medication'],
        faqs: [
          { question: 'How is CBT-I different from taking sleeping pills?', answer: 'Sleeping pills act as sedatives but do not cure the underlying sleep-anxiety loop. CBT-I permanently retrains your brain to associate the bed with deep sleep.' }
        ]
      },
      {
        name: 'Grief Counselling',
        price: '₹1800',
        duration: '50 min',
        shortDescription: 'Compassionate clinical support for bereavement, divorce, severe life transitions, and major personal loss.',
        suitableFor: ['Adults', 'Senior Citizens'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['Persistent complex bereavement', 'Sudden loss trauma', 'Difficulty moving forward'],
        treatmentApproach: 'Dual-process model of coping, emotional containment, and narrative therapy.',
        benefits: ['Somatic grief stabilization', 'Integration of loss into daily meaning', 'Adaptive adjustment to new life roles'],
        faqs: [
          { question: 'When is the right time to seek grief therapy?', answer: 'Whenever you feel the weight of loss is interfering with your basic daily functions or when the emotional pain feels entirely overwhelming.' }
        ]
      },
      {
        name: 'Relationship & Family Counselling',
        price: '₹2000',
        duration: '60 min',
        shortDescription: 'Systemic family intervention to rebuild trust, clarify interpersonal communication, and resolve deep conflict patterns.',
        suitableFor: ['Adults'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['Frequent communication breakdown', 'Marital discord', 'Intergenerational conflicts'],
        treatmentApproach: 'Systemic family therapy, active listening protocols, and emotionally focused interventions.',
        benefits: ['De-escalation of chronic conflicts', 'Re-established emotional safety', 'Healthy boundary boundaries'],
        faqs: [
          { question: 'Does my family member have to attend?', answer: 'While joint attendance yields optimal results, individual systemic therapy is still highly effective in resolving relationship blocks.' }
        ]
      },
      {
        name: 'Adjustment & Personality Disorder Therapy',
        price: '₹2200',
        duration: '60 min',
        shortDescription: 'Long-term psychotherapeutic plans addressing emotional dysregulation, self-identity crises, and maladaptive traits.',
        suitableFor: ['Adults'],
        types: ['Therapy', 'Offline'],
        clinicalIndications: ['Borderline traits', 'Chronic emptiness', 'Emotional instability', 'Severe relational crises'],
        treatmentApproach: 'Dialectical Behavior Therapy (DBT) skills (mindfulness, distress tolerance, emotional regulation).',
        benefits: ['Stabilized emotional baselines', 'Reduced self-harming urges', 'Functional interpersonal stability'],
        faqs: [
          { question: 'Is personality disorder therapy long-term?', answer: 'Yes, modifying deep-seated personality schemas and behavior loops generally requires sustained therapy over several months.' }
        ]
      }
    ]
  },
  {
    id: 'neuropsychology',
    code: 'TMC-02',
    title: 'Neuropsychology',
    icon: 'Activity',
    description: 'Expert mapping of brain-behavior relationships and neuro-rehabilitation for stroke, trauma, and memory decline.',
    services: [
      {
        name: 'Neuropsychological Consultation',
        price: '₹2500',
        duration: '60 min',
        shortDescription: 'Specialized clinical assessment of cognitive deficits arising from neurological illnesses, stroke, or aging.',
        suitableFor: ['Adults', 'Senior Citizens'],
        types: ['Assessment', 'Offline'],
        clinicalIndications: ['Post-stroke memory issues', 'Head injury cognitive decline', 'Inexplicable confusion'],
        treatmentApproach: 'Clinical neurological history, brief mental state examinations, and syndromal analysis.',
        benefits: ['Precise mapping of brain deficits', 'Differentiating medical vs emotional memory loss', 'Custom rehabilitation blueprint'],
        faqs: [
          { question: 'How is this different from a neurological visit?', answer: 'A neurologist focuses on physical brain structures and chemistry (scans/meds); a neuropsychologist maps how those physical structures translate into active thinking, behavior, and daily abilities.' }
        ]
      },
      {
        name: 'Comprehensive Neuropsychological Assessment',
        price: '₹8500',
        duration: '180 min',
        shortDescription: 'Gold-standard battery testing (Luria-Nebraska / Halstead-Reitan) evaluating memory, attention, language, and motor networks.',
        suitableFor: ['Adults', 'Senior Citizens'],
        types: ['Assessment', 'Offline'],
        clinicalIndications: ['Traumatic brain injury tracking', 'Complex dementia staging', 'Pre-surgery baseline mapping'],
        treatmentApproach: 'Multi-domain neuropsychological battery, executive testing, and computerized cognitive drills.',
        benefits: ['Quantified scores across 10+ cognitive domains', 'Legally certified diagnostic clinical dossier', 'Baseline for progress comparison'],
        faqs: [
          { question: 'Why does the test take 3 hours?', answer: 'We evaluate multiple pathways including attention, fine motor speed, auditory recall, visuospatial skills, and logic, ensuring a thorough brain mapping.' }
        ]
      },
      {
        name: 'Cognitive Rehabilitation & Brain Training',
        price: '₹2000',
        duration: '50 min',
        shortDescription: 'Targeted computer-aided and manual drills to rebuild brain plasticity post-injury, stroke, or cognitive decline.',
        suitableFor: ['Adults', 'Senior Citizens'],
        types: ['Rehabilitation', 'Offline'],
        clinicalIndications: ['Aphasia', 'Hemispatial neglect', 'Executive dysfunction', 'Post-stroke memory deficits'],
        treatmentApproach: 'Neuroplasticity coaching, computerized cognitive exercises, compensatory training, and environmental modifications.',
        benefits: ['Accelerated return to independent living', 'Rebuilt memory search capabilities', 'Enhanced attention focusing capacity'],
        faqs: [
          { question: 'Can lost brain functions be fully recovered?', answer: 'While recovery levels vary by injury, cognitive rehabilitation leverages the brain\'s inherent neuroplasticity to build backup pathways and compensation methods.' }
        ]
      },
      {
        name: 'Dementia & Stroke Cognitive Staging',
        price: '₹5500',
        duration: '120 min',
        shortDescription: 'Focused evaluation using specialized geriatric and vascular memory tests to guide caregiving and medical protocols.',
        suitableFor: ['Senior Citizens'],
        types: ['Assessment', 'Offline'],
        clinicalIndications: ['Alzheimer\'s worry', 'Frequent repeat questions', 'Lost in familiar streets', 'Post-stroke apathy'],
        treatmentApproach: 'Clinical Dementia Rating (CDR), cognitive screenings, and activities of daily living (ADL) profiles.',
        benefits: ['Clear staging of disease progression', 'Specific caregiver behavior modification guidance', 'Maximizing safe physical living arrangements'],
        faqs: [
          { question: 'Is this helpful for early-stage memory changes?', answer: 'Extremely helpful. Detecting cognitive changes early lets families implement protective neuro-drills and plan appropriate medical pathways.' }
        ]
      }
    ]
  },
  {
    id: 'psychotherapy',
    code: 'TMC-03',
    title: 'Psychotherapy',
    icon: 'MessageSquareText',
    description: 'Elite clinical talk therapy programs applying modern psychotherapeutic modalities for deep inner healing.',
    services: [
      {
        name: 'Cognitive Behavioural Therapy (CBT)',
        price: '₹1800',
        duration: '50 min',
        shortDescription: 'Action-oriented therapy addressing negative cognitive cycles and developing positive daily coping mechanics.',
        suitableFor: ['Children', 'Adults', 'Senior Citizens'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['Cognitive distortions', 'Depressive feedback loops', 'Chronic performance anxiety'],
        treatmentApproach: 'Socratic questioning, cognitive restructuring, behavior tracking logs, and exposure hierarchies.',
        benefits: ['Rapid symptom alleviation', 'Lifetime self-guided emotional toolkit', 'Clear insight into emotional triggers'],
        faqs: [
          { question: 'Is CBT helpful for everyone?', answer: 'Yes, CBT is internationally recognized as the most scientifically backed approach for a wide spectrum of psychological symptoms.' }
        ]
      },
      {
        name: 'Acceptance and Commitment Therapy (ACT)',
        price: '₹2000',
        duration: '50 min',
        shortDescription: 'Mindfulness-based therapy focusing on cognitive defusion and aligning actions with personal life values.',
        suitableFor: ['Adults'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['Existential distress', 'Chronic pain adaptation', 'Pervasive self-criticism'],
        treatmentApproach: 'Acceptance strategies, defusion metaphors, values clarification, and committed action programs.',
        benefits: ['Higher psychological flexibility', 'Living life fully despite symptoms', 'Reduced struggle against uncomfortable emotions'],
        faqs: [
          { question: 'How does ACT differ from CBT?', answer: 'Instead of trying to change or fix negative thoughts (CBT), ACT teaches you to change your relationship with them, viewing them simply as passing thoughts.' }
        ]
      },
      {
        name: 'Dialectical Behaviour Therapy (DBT)',
        price: '₹2200',
        duration: '50 min',
        shortDescription: 'Focused skills training in emotional regulation, distress tolerance, and interpersonal effectiveness.',
        suitableFor: ['Adults'],
        types: ['Therapy', 'Offline'],
        clinicalIndications: ['Severe mood swings', 'Impulsive outbursts', 'Unstable relationships', 'Emotional hyper-reactivity'],
        treatmentApproach: 'Dialectical reconciliation, distress tolerance training, emotional labeling, and validation.',
        benefits: ['Stabilized behavioral responses', 'Greatly enhanced distress threshold', 'Healthy interpersonal communication'],
        faqs: [
          { question: 'What is a dialectic?', answer: 'It is the balance of two opposing forces: accepting yourself exactly as you are, while simultaneously working hard to change your behavior.' }
        ]
      },
      {
        name: 'Schema Therapy',
        price: '₹2200',
        duration: '60 min',
        shortDescription: 'Advanced integrative therapy addressing deeply rooted childhood psychological schemas and relational patterns.',
        suitableFor: ['Adults'],
        types: ['Therapy', 'Offline'],
        clinicalIndications: ['Repetitive relationship failure', 'Core abandonment anxiety', 'Chronic clinical perfectionism'],
        treatmentApproach: 'Schema identification, limited reparenting, chair work, and cognitive-behavioral pattern breaking.',
        benefits: ['Healed core childhood wounds', 'Shattered self-sabotaging patterns', 'Deep emotional integration'],
        faqs: [
          { question: 'How long does Schema Therapy last?', answer: 'Schema therapy works on core personality roots, meaning clients typically continue sessions for 6 months to a year.' }
        ]
      }
    ]
  },
  {
    id: 'psychological-assessment',
    code: 'TMC-04',
    title: 'Psychological Assessment',
    icon: 'FileSpreadsheet',
    description: 'Gold-standard standardized testing for IQ, clinical diagnosis confirmation, neurodevelopment, and forensic purposes.',
    services: [
      {
        name: 'Adult IQ & Cognitive Profile Assessment',
        price: '₹4500',
        duration: '120 min',
        shortDescription: 'Standardized evaluation using the Wechsler Adult Intelligence Scale (WAIS-IV) to determine precise cognitive profile.',
        suitableFor: ['Adults'],
        types: ['Assessment', 'Offline'],
        clinicalIndications: ['Cognitive strengths identification', 'Academic accommodations', 'Vocational alignment needs'],
        treatmentApproach: 'Administration of verbal comprehension, perceptual reasoning, working memory, and processing speed subtests.',
        benefits: ['Accurately quantified FSIQ score', 'Identified latent mental blocks', 'Legally recognized certification'],
        faqs: [
          { question: 'Is the test score kept confidential?', answer: 'Absolutely. Reports are only shared with the client or authorized legal guardians under strict consent protocols.' }
        ]
      },
      {
        name: 'Minnesota Multiphasic Personality Inventory (MMPI-3)',
        price: '₹6000',
        duration: '150 min',
        shortDescription: 'Standardized comprehensive diagnostic profile testing for deep clinical diagnosis validation and personality profiling.',
        suitableFor: ['Adults'],
        types: ['Assessment', 'Offline'],
        clinicalIndications: ['Complex diagnostic differentiation', 'Court or corporate fitness evaluation', 'Treatment planning baseline'],
        treatmentApproach: 'Supervised psychometric assessment covering somatic, cognitive, emotional, and interpersonal scales.',
        benefits: ['Highly objective psychological data', 'Validity check against faking/exaggeration', 'Clinical grade diagnostic corroboration'],
        faqs: [
          { question: 'Do I get the report immediately?', answer: 'No, MMPI results require expert psychometric scoring and detailed clinical synthesis. Reports are typically ready within 48 to 72 hours.' }
        ]
      },
      {
        name: 'ADHD, Autism & Learning Disability Assessments',
        price: '₹8500',
        duration: '180 min',
        shortDescription: 'Standardized multi-disciplinary testing (using CARS, ADOS, or Malin\'s battery) for neurodevelopmental diagnosis.',
        suitableFor: ['Children', 'Adults'],
        types: ['Assessment', 'Offline'],
        clinicalIndications: ['Academic lag', 'Hyperactivity', 'Social communication deficits', 'Reaching developmental milestones late'],
        treatmentApproach: 'Structured play observation, cognitive profile testing, clinical grading scale, and parental interviews.',
        benefits: ['Clear diagnostic standing', 'Tailored school accommodation letters (CBSE/ICSE compliant)', 'Targeted neurodevelopmental plan'],
        faqs: [
          { question: 'Are these diagnostic reports valid for school board accommodations?', answer: 'Yes, our Clinical Psychologists are licensed by the Rehabilitation Council of India (RCI), making our certified reports legally accepted for CBSE/ICSE board exam concessions.' }
        ]
      }
    ]
  },
  {
    id: 'child-guidance',
    code: 'TMC-05',
    title: 'Child Guidance Clinic',
    icon: 'Baby',
    description: 'Evidence-based intervention, play therapy, behavior modification, and parental training for neurodevelopmental challenges.',
    services: [
      {
        name: 'Child Clinical Consultation',
        price: '₹1800',
        duration: '60 min',
        shortDescription: 'Specialized clinical assessment evaluating emotional, academic, and behavioral concerns in children aged 2-12.',
        suitableFor: ['Children'],
        types: ['Assessment', 'Offline'],
        clinicalIndications: ['Bed-wetting', 'Temper tantrums', 'Sudden school refusal', 'Social withdrawal'],
        treatmentApproach: 'Child-friendly play interaction, parental developmental mapping, and pediatric symptom checkers.',
        benefits: ['Clarity on childhood emotional blocks', 'Early developmental risk detection', 'Practical initial path for parents'],
        faqs: [
          { question: 'Do I sit with my child during the consultation?', answer: 'Usually, the session is divided: we spend time talking to the parents first, then observe the child, and finally hold a joint review.' }
        ]
      },
      {
        name: 'Parent Management Training (PMT)',
        price: '₹2000',
        duration: '50 min',
        shortDescription: 'Active skills training for parents to handle aggressive behaviors, sibling rivalry, and establish positive boundaries.',
        suitableFor: ['Adults'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['Oppositional Defiant Disorder traits', 'Consistent household friction', 'Parental burnout'],
        treatmentApproach: 'Behavioral conditioning models, positive reinforcement schedules, and emotional containment education.',
        benefits: ['Reduced child tantrums', 'Peaceful, collaborative household atmosphere', 'Strengthened parent-child emotional attachment'],
        faqs: [
          { question: 'Can single parents join this program?', answer: 'Absolutely. PMT is highly flexible and adapted to single-parent households, co-parenting setups, and extended families.' }
        ]
      },
      {
        name: 'Play & Social Skills Therapy',
        price: '₹1800',
        duration: '45 min',
        shortDescription: 'Structured therapeutic play and interaction drills to build empathy, peer communication, and emotional release.',
        suitableFor: ['Children'],
        types: ['Therapy', 'Offline'],
        clinicalIndications: ['Autism spectrum challenges', 'Extreme shyness', 'Difficulty making friends', 'Post-trauma mutism'],
        treatmentApproach: 'Structured play scripts, expressive arts therapy, turn-taking exercises, and non-verbal expression mapping.',
        benefits: ['Enhanced social confidence', 'Healthy age-appropriate expression of feelings', 'Reduced sibling aggression and peer anxiety'],
        faqs: [
          { question: 'How does play act as therapy?', answer: 'For a child, toys are their words and play is their language. It allows them to process complex fears and feelings that they cannot put into spoken words.' }
        ]
      }
    ]
  },
  {
    id: 'biofeedback',
    code: 'TMC-06',
    title: 'Biofeedback Suite',
    icon: 'Activity',
    description: 'High-tech physiological monitoring and training to master the autonomic nervous system and somatic stress.',
    services: [
      {
        name: 'HRV & EMG Biofeedback Session',
        price: '₹1800',
        duration: '45 min',
        shortDescription: 'Computerized training mapping muscle tension and Heart Rate Variability to cure chronic anxiety, migrains, and hypertension.',
        suitableFor: ['Children', 'Adults', 'Senior Citizens'],
        types: ['Rehabilitation', 'Offline'],
        clinicalIndications: ['Somatic headaches', 'Chronic panic', 'Vascular hypertension', 'Hyperventilation'],
        treatmentApproach: 'Real-time physiological sensor connection, respiratory pacing, and deep neuro-relaxation bio-coupling.',
        benefits: ['Quantifiable control over somatic symptoms', 'Calmed autonomic nervous system', 'No-drug treatment for stress-induced pains'],
        faqs: [
          { question: 'Is biofeedback painful or invasive?', answer: 'Not at all. We only place surface sensors (like small stickers or finger clips) to read your body\'s electrical signals. No electricity is sent into your body.' }
        ]
      },
      {
        name: 'Quantitative EEG (qEEG) & Neurofeedback',
        price: '₹2500',
        duration: '50 min',
        shortDescription: 'Direct brainwave feedback to retrain electrical frequencies for peak attention, sleep control, and ADHD management.',
        suitableFor: ['Children', 'Adults'],
        types: ['Rehabilitation', 'Offline'],
        clinicalIndications: ['ADHD distraction', 'Severe insomnia', 'TBI recovery', 'Peak athletic focus needs'],
        treatmentApproach: 'Sensory-motor rhythm (SMR) training, computerized sound-video brainwave game loops.',
        benefits: ['Enhanced brainwave coordination', 'Substantially improved focus span', 'Permanent correction of sleep-onset delays'],
        faqs: [
          { question: 'How many sessions are typically required?', answer: 'Sustained changes in brainwave frequencies generally require a continuous block of 10 to 15 biofeedback sessions.' }
        ]
      },
      {
        name: '10-Session Comprehensive Biofeedback Package',
        price: '₹16000',
        duration: '45 min/session',
        shortDescription: 'Discounted multi-session package designed to permanently regulate stress responses and somatic muscle tension.',
        suitableFor: ['Children', 'Adults', 'Senior Citizens'],
        types: ['Rehabilitation', 'Offline'],
        clinicalIndications: ['Chronic pain syndromes', 'Severe panic disorder', 'Long-term stress recovery'],
        treatmentApproach: 'Progressive biofeedback training, adaptive threshold pacing, and continuous home-practice logs.',
        benefits: ['High cost savings', 'Sustained clinical outcome tracing', 'Permanent habituation of breathing relaxation'],
        faqs: [
          { question: 'What is the scheduling frequency for the package?', answer: 'We typically recommend booking 2 sessions per week to ensure optimal retraining progress.' }
        ]
      }
    ]
  },
  {
    id: 'student-wellness',
    code: 'TMC-07',
    title: 'Student Wellness Centre',
    icon: 'GraduationCap',
    description: 'Empowering students to overcome exam anxiety, focus blocks, screen addiction, and navigate career transitions.',
    services: [
      {
        name: 'Student Psychological Consultation',
        price: '₹1000',
        duration: '50 min',
        shortDescription: 'Highly subsidized counseling addressing study anxiety, performance blocks, peer pressure, and self-esteem.',
        suitableFor: ['Children', 'Adults'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['Exam dread', 'Focus failure', 'Compulsive phone checking', 'Peer exclusion feelings'],
        treatmentApproach: 'Student-centered counseling, behavioral pacing, stress inoculation, and digital detox contracts.',
        benefits: ['Substantially reduced test anxiety', 'Healthy relationship with screens', 'Rebuilt self-confidence'],
        faqs: [
          { question: 'Can students visit without parents?', answer: 'While college students (18+) can attend independently, minor students must have parental consent for ongoing therapeutic plans.' }
        ]
      },
      {
        name: 'Career Guidance & Stream Selection Assessment',
        price: '₹1500',
        duration: '60 min',
        shortDescription: 'Scientific matching of interest patterns, personality, and cognitive capabilities to map academic streams and careers.',
        suitableFor: ['Children', 'Adults'],
        types: ['Assessment', 'Online', 'Offline'],
        clinicalIndications: ['Confusion in stream choices (Class 10/12)', 'Career dissatisfaction', 'Lack of academic drive'],
        treatmentApproach: 'Standardized interest inventory tests, personality mapping, and occupational choice matrices.',
        benefits: ['Clear stream decision charts', 'Eliminated parental-student alignment tension', 'Saves years of costly academic missteps'],
        faqs: [
          { question: 'Does the career assessment include a written report?', answer: 'Yes, a complete multi-page career dossier mapping your cognitive strengths to vocational categories is shared.' }
        ]
      },
      {
        name: 'Study Skills & Memory Mastery Program',
        price: '₹4000',
        duration: '4 Sessions',
        shortDescription: 'Multi-session clinical training teaching active recall, spaced repetition, time mapping, and deep attention control.',
        suitableFor: ['Children', 'Adults'],
        types: ['Rehabilitation', 'Online', 'Offline'],
        clinicalIndications: ['Frequent blanking out during exams', 'Poor study organization', 'Inability to sustain focus'],
        treatmentApproach: 'Active learning protocols, Cornell note-taking, memory palace drills, and anxiety management.',
        benefits: ['Measurable increase in test recall', 'Highly organized homework habits', 'Shorter, more effective study cycles'],
        faqs: [
          { question: 'Is this a tuition class?', answer: 'No. We do not teach school subjects. We teach the psychological science of how memory works and how to study efficiently.' }
        ]
      }
    ]
  },
  {
    id: 'corporate-wellness',
    code: 'TMC-08',
    title: 'Corporate Mental Health',
    icon: 'Briefcase',
    description: 'Corporate employee assistance, executive burnout coaching, and stress audit programs for corporate structures.',
    services: [
      {
        name: 'Employee Assistance Program (EAP) Integration',
        price: 'Custom Pricing',
        duration: 'Tailored Plans',
        shortDescription: 'Comprehensive, confidential clinical support pipeline for company employees facing personal or professional distress.',
        suitableFor: ['Adults'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['High employee absenteeism', 'Workplace burnout crisis', 'Underperforming teams'],
        treatmentApproach: 'Confidential corporate helpdesk, crisis intervention, brief solution-focused therapy, and wellness tracking.',
        benefits: ['Significantly reduced company attrition', 'Greatly enhanced team morale', 'Direct boost in productivity metrics'],
        faqs: [
          { question: 'Are employee sessions shared with corporate HR?', answer: 'Never. All clinical interactions are strictly confidential under healthcare guidelines. HR only receives anonymous aggregate usage reports.' }
        ]
      },
      {
        name: 'Corporate Stress & Burnout Audit',
        price: 'Custom Pricing',
        duration: 'Per Project',
        shortDescription: 'Organizational health assessment analyzing systemic stressors, role ambiguities, and creating healthier work environments.',
        suitableFor: ['Adults'],
        types: ['Assessment', 'Online', 'Offline'],
        clinicalIndications: ['High team turnover', 'Excessive toxic workplace complaints', 'Pervasive low enthusiasm'],
        treatmentApproach: 'Anonymized psychometric stress screening, systemic focus groups, and leadership structural reviews.',
        benefits: ['Data-driven employee strain maps', 'Clear actionable structural fixes', 'Reduced clinical health insurance claims'],
        faqs: [
          { question: 'What is the typical audit duration?', answer: 'An audit depends on the organization size but is generally completed within 2 to 4 weeks.' }
        ]
      },
      {
        name: 'Executive Leadership Resilience Coaching',
        price: 'Custom Pricing',
        duration: '60 min/session',
        shortDescription: 'Elite clinical performance and mental health coaching for founders, CEOs, and senior vice-presidents.',
        suitableFor: ['Adults'],
        types: ['Therapy', 'Online', 'Offline'],
        clinicalIndications: ['Extreme decision fatigue', 'Imposter syndrome', 'High-stakes pitch panic', 'Workplace isolation'],
        treatmentApproach: 'Executive cognitive appraisal, stress inoculation, emotional containment training, and situational leadership drills.',
        benefits: ['Clarity under high-stakes pressures', 'Improved emotional intelligence (EQ) in leadership', 'Eliminated executive isolation burnout'],
        faqs: [
          { question: 'Is this standard life coaching?', answer: 'No. This coaching is conducted by registered Clinical Psychologists who understand the underlying neurological and behavioral science of high-stress performance.' }
        ]
      }
    ]
  }
];

export interface PremiumPackage {
  name: string;
  price: string;
  originalPrice?: string;
  description: string;
  includes: string[];
}

export const PREMIUM_PACKAGES: PremiumPackage[] = [
  {
    name: 'Mental Health Check-up Package',
    price: '₹3500',
    description: 'A comprehensive preventive mental wellness and personality baseline screen.',
    includes: ['Comprehensive Symptom Screening', 'Basic Personality Profile', 'Stress Level Assessment', '60-Min Clinical Feedback Session']
  },
  {
    name: 'Executive Wellness Package',
    price: '₹7500',
    description: 'Substance, sleep, and cardiovascular stress mapping for high-performance leaders.',
    includes: ['Autonomic Stress Response Audit', 'Sleep Quality Index Scoring', 'Executive Burnout Diagnostics', 'Resilience Mastery Blueprint Session']
  },
  {
    name: 'Child Development Package',
    price: '₹8500',
    description: 'Complete developmental, academic, and behavioral screening for children.',
    includes: ['Developmental Milestone Audit', 'Standardized IQ Screening (Child)', 'Attention/Behavioral Mapping', 'Detailed Parent Action Plan Report']
  },
  {
    name: 'Comprehensive Neuropsychology Package',
    price: '₹9500',
    description: 'Full-spectrum mapping of brain-behavior coordination, memory, and executive pathways.',
    includes: ['3-Hour Comprehensive Neuropsychological Battery', 'Certified Diagnosis & Neuro-mapping Report', '2 Personalized Neuro-Rehab Sample Sessions', 'Geriatric Memory Staging (where applicable)']
  },
  {
    name: 'Senior Citizen Brain Health Package',
    price: '₹6500',
    description: 'Proactive evaluation and protective strategy mapping for aging brains.',
    includes: ['Early Dementia/MCI Screening', 'Geriatric Depression Index Mapping', 'Somatic Balance Check', 'Cognitive Protection & Recall Blueprint']
  }
];
