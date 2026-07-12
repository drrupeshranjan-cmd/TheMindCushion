import { ExpertProfile, ClinicalService, PsychologicalAssessment, BlogPost } from './types';

export const EXPERTS: ExpertProfile[] = [
  {
    id: 'dr-richa',
    name: 'Dr. Richa Priyamvada',
    title: 'Founder & Director • Consultant Clinical Psychologist',
    image: 'https://themindcushion.in/wp-content/uploads/2023/03/DrRicha-1-e1683646532796.jpeg',
    regNo: 'RCI CRR No. A28396',
    experience: '15+ Years of Clinical and Research Experience',
    qualifications: [
      { degree: 'Post Doctorate (Govt. of India)', institution: 'Patna University' },
      { degree: 'Ph.D. in Clinical Psychology', institution: 'Patna University' },
      { degree: 'M.Phil. in Clinical Psychology', institution: 'Ranchi Institute of Neuropsychiatry and Allied Sciences (RINPAS)' }
    ],
    biography: 'Dr. Richa Priyamvada is a Clinical Psychologist, licensed under the Rehabilitation Council of India. She was awarded her Post Doctorate (Govt. of India) and PhD from Patna University, and her MPhil in Clinical Psychology from Ranchi Institute of Neuropsychiatry and Allied Sciences. She holds expertise in neuropsychological assessment and rehabilitation, cognitive retraining, cognitive behavior therapy, behavior modification, and family therapy. In keeping with current times, she has also worked in developing psychological interventions for post COVID-19 times. Along with clinical work, she is an active researcher and an academician in current trends of clinical psychology, neuropsychology, and general psychology.',
    expertise: [
      'Neuropsychological Rehabilitation',
      'Cognitive Behavioural Therapy (CBT)',
      'Biofeedback Training',
      'Child & Adolescent Guidance',
      'Complex Diagnostic Assessments',
      'Adult Psychopathology Intervention'
    ],
    awards: [
      'Excellence in Clinical Neuropsychology Award, 2022',
      'Outstanding Contribution to Community Mental Health, Bhopal, 2021',
      'Young Scientist Fellowship, Department of Science & Technology (DST)'
    ],
    publications: [
      {
        title: 'Cognitive Deficits and Neurorehabilitation Pathways in Traumatic Brain Injury',
        journal: 'Indian Journal of Clinical Psychology',
        year: '2020'
      },
      {
        title: 'Efficacy of Biofeedback in Management of Generalized Anxiety Disorders',
        journal: 'Journal of Association of Clinical Psychologists',
        year: '2018'
      }
    ],
    memberships: [
      'Rehabilitation Council of India (RCI) Registered Professional',
      'Life Member, Indian Association of Clinical Psychologists (IACP)',
      'Associate Member, National Academy of Psychology (NAOP)'
    ]
  },
  {
    id: 'miss-soumya',
    name: 'Miss Soumya Sharma',
    title: 'Consultant Clinical Psychologist & Psychotherapist',
    image: 'https://themindcushion.in/wp-content/uploads/2023/03/MsSoumya.jpeg',
    regNo: 'RCI CRR No. A113226',
    experience: '6+ Years of Dedicated Clinical Practice',
    qualifications: [
      { degree: 'M.Phil. in Clinical Psychology (with Distinction)', institution: 'Institute of Mental Health and Hospital (erstwhile Agra Mental Hospital), Agra', year: '2021' },
      { degree: 'M.A. in Clinical Psychology (Gold Medalist)', institution: 'Jagran Lakecity University, Bhopal', year: '2019' },
      { degree: 'B.Sc. in Psychology', institution: 'University of Nottingham, United Kingdom', year: '2017' }
    ],
    biography: 'Miss Soumya Sharma is an RCI-registered Clinical Psychologist (CRR-A113226) from Bhopal, Madhya Pradesh, India. Across diverse academic landscapes, including the United Kingdom and premier Indian training institutions, she has explored the intricacies of human behavior, focusing on cognitive deficits in psychotic disorders, and risk-taking and impulsivity in adolescents and adults. Her evidence-based approach is tailored to help patients navigate deep clinical and psychological challenges.',
    expertise: [
      'Clinical Assessment & Diagnostics',
      'Cognitive Rehabilitation',
      'Adolescent & Adult Behavioral Therapy',
      'Impulsivity & Risk-Taking Management',
      'Anxiety, Depression & Mood Disorders',
      'Mindfulness-Based Interventions'
    ],
    awards: [
      'M.Phil. in Clinical Psychology with Distinction, Institute of Mental Health and Hospital, Agra',
      'Gold Medalist, M.A. in Clinical Psychology, Jagran Lakecity University, Bhopal'
    ],
    publications: [
      {
        title: 'Intricacies of Human Behaviour on Cognitive Deficits in Psychotic Disorders to Risk-Taking and Impulsivity',
        journal: 'Clinical and Psychological Studies Journal',
        year: '2022'
      }
    ],
    memberships: [
      'Rehabilitation Council of India (RCI) Registered Professional (CRR-A113226)',
      'Professional Member, Indian Association of Clinical Psychologists'
    ]
  }
];

export const SPECIALITY_CLINICS: ClinicalService[] = [
  {
    id: 'clinical-psychology',
    title: 'Clinical Psychology',
    icon: 'Brain',
    description: 'Expert diagnostics, scientific evidence-based treatment plans for depression, anxiety, OCD, bipolar, and complex personality distress.',
    overview: 'Our Clinical Psychology services leverage advanced psychotherapeutic frameworks to assess, diagnose, and treat complex mental health disorders. Following guidelines inspired by Mayo Clinic and NIMHANS, we focus on restoring complete functional capabilities.',
    symptoms: [
      'Persistent sadness, empty mood, or loss of interest in daily life',
      'Excessive worrying, panic attacks, or unmanageable dread',
      'Intrusive thoughts and repetitive compulsions (OCD symptoms)',
      'Severe mood fluctuations and emotional dysregulation'
    ],
    treatment: [
      'Comprehensive Clinical Diagnostic Interviews',
      'Cognitive Behavioural Therapy (CBT)',
      'Acceptance and Commitment Therapy (ACT)',
      'Schema Therapy and Dialectical Behaviour Therapy (DBT)'
    ],
    faqs: [
      { question: 'What can I expect in the first session?', answer: 'The first session focuses on a detailed clinical history, understanding your current distress, and setting collaborative therapeutic goals.' },
      { question: 'Are these therapy sessions strictly confidential?', answer: 'Yes, all sessions follow the highest ethical standards of patient confidentiality as outlined by RCI and major global psychological associations.' }
    ]
  },
  {
    id: 'neuropsychology',
    title: 'Neuropsychology',
    icon: 'Activity',
    description: 'Advanced assessment and customized neuro-rehabilitation for stroke, traumatic brain injury, ADHD, and degenerative memory disorders.',
    overview: 'Clinical Neuropsychology deals with the relationship between brain systems and behavior. We specialize in mapping cognitive deficits caused by neurological issues and engineering structured rehabilitation programs to restore independence.',
    symptoms: [
      'Memory impairment, confusion, or forgetfulness post-stroke or injury',
      'Difficulties with concentration, executive planning, and problem-solving',
      'Aphasia, language deficits, or sudden spatial disorientation',
      'Behavioral changes or personality shifts following neurological trauma'
    ],
    treatment: [
      'Comprehensive Luria-Nebraska or Halstead-Reitan Battery Assessments',
      'Memory Training and Attentional Retraining Protocols',
      'Neuro-rehabilitative exercises for executive dysfunction',
      'Family counseling and support plans for stroke and dementia care'
    ],
    faqs: [
      { question: 'Who needs a neuropsychological evaluation?', answer: 'Individuals who have suffered traumatic brain injuries, stroke, carbon monoxide poisoning, or are experiencing signs of cognitive decline or dementia.' },
      { question: 'How long does a neuropsychological test take?', answer: 'Depending on the depth required, tests can take anywhere from 2 to 5 hours, often split into comfortable intervals.' }
    ]
  },
  {
    id: 'psychotherapy',
    title: 'Psychotherapy',
    icon: 'MessageSquareText',
    description: 'Highly personalized talk therapy utilizing CBT, MBCT, and psychodynamic counseling to facilitate inner healing and resilience.',
    overview: 'Psychotherapy involves structured conversations to explore feelings, behavioral patterns, and personal relationships. It provides a safe space to cultivate adaptive coping mechanics and transform destructive thought patterns.',
    symptoms: [
      'Struggles with emotional transitions, grief, or personal loss',
      'Repeated relationship instability or communication difficulties',
      'Pervasive self-doubt, existential crises, or career-related burnouts',
      'Somatic symptoms with no medical explanation (psychosomatic pain)'
    ],
    treatment: [
      'Mindfulness-Based Cognitive Therapy (MBCT)',
      'Grief and Bereavement Counseling',
      'Systemic Family and Marital Psychotherapy',
      'Supportive and Insight-Oriented Psychotherapy'
    ],
    faqs: [
      { question: 'What is the difference between counseling and psychotherapy?', answer: 'Counseling is typically short-term and focuses on specific current issues. Psychotherapy is deeper, exploring long-term emotional and behavioral patterns to resolve core personality conflicts.' }
    ]
  },
  {
    id: 'psychological-assessment',
    title: 'Psychological Assessment',
    icon: 'FileSpreadsheet',
    description: 'Gold-standard diagnostic testing for IQ, personality profiles, cognitive decline, clinical diagnostic validation, and career mapping.',
    overview: 'We offer an array of standardized diagnostic tools to quantify psychological profiles. Accurate measurement is critical to framing precise, evidence-based psychotherapeutic and therapeutic paths.',
    symptoms: [
      'Unclear diagnosis of mental or cognitive symptoms',
      'Need for formal intelligence verification or learning capabilities',
      'Pre-employment or academic accommodation requirements',
      'Personality profiling for clinical or career evaluation'
    ],
    treatment: [
      'Wechsler Adult Intelligence Scale (WAIS-IV) Testing',
      'Minnesota Multiphasic Personality Inventory (MMPI-3)',
      'Rorschach Inkblot Test (Exner Comprehensive System)',
      'Neurodevelopmental Diagnostic Batteries'
    ],
    faqs: [
      { question: 'Do you provide formal certified evaluation reports?', answer: 'Yes, all reports are certified by RCI-registered clinical psychologists, making them legally valid for school accommodations, legal cases, and medical records.' }
    ]
  },
  {
    id: 'child-guidance-clinic',
    title: 'Child Guidance Clinic',
    icon: 'Baby',
    description: 'Specialized interventions for ADHD, Autism, Learning Disabilities, conduct issues, school refusal, and parental support.',
    overview: 'The Child Guidance Clinic focuses on early identification and nurturing intervention. We assist children and parents in navigating ADHD, autism spectrum conditions, childhood depression, and academic underachievement with gentle, play-based and behavioral methods.',
    symptoms: [
      'Inattention, impulsivity, and hyperactive school behaviors (ADHD)',
      'Delayed speech, social isolation, and restricted repetitive behaviors (Autism)',
      'Difficulty reading, writing, or solving basic arithmetic (Learning Disabilities)',
      'Frequent temper tantrums, school avoidance, or behavioral rebellion'
    ],
    treatment: [
      'Applied Behavior Analysis (ABA) & Play Therapy',
      'Social Skills Groups and Communication Scaffolding',
      'Parent Management Training (PMT) and School Liaison Support',
      'Sensory Integration and Sensory-Motor Facilitation'
    ],
    faqs: [
      { question: 'At what age should I bring my child for an assessment?', answer: 'Early intervention is critical. If you observe developmental delays or persistent school struggles, evaluations can be initiated as early as 2.5 to 3 years of age.' }
    ]
  },
  {
    id: 'biofeedback',
    title: 'Biofeedback',
    icon: 'HeartPulse',
    description: 'Non-invasive, state-of-the-art computer-aided training to control physiological stress, heart rate variability, and muscle tension.',
    overview: 'Biofeedback is a scientific technique that teaches patients to improve their health by monitoring their own physiological responses. Sensors measure variables like muscle tension, skin temperature, and heart rate variability (HRV), guiding patients to self-regulate bodily functions associated with anxiety, migraine, and chronic pain.',
    symptoms: [
      'Chronic tension headaches, migraines, or neck-shoulder tightness',
      'Severe somatic anxiety, panic palpitations, or shallow breathing',
      'Hypertension triggered by persistent emotional stress',
      'Insomnia or difficulty entering a deeply relaxed parasympathetic state'
    ],
    treatment: [
      'Heart Rate Variability (HRV) Biofeedback',
      'Electromyography (EMG) Muscle Tension Training',
      'Galvanic Skin Response (GSR) Stress Training',
      'Diaphragmatic Breathing and Thermal Feedback Exercises'
    ],
    faqs: [
      { question: 'Is biofeedback safe and are there any side effects?', answer: 'Biofeedback is completely safe, natural, and non-invasive. Since it does not utilize any medication or electric shocks, there are absolutely no negative side effects.' }
    ]
  },
  {
    id: 'student-wellness-centre',
    title: 'Student Wellness Centre',
    icon: 'GraduationCap',
    description: 'Dedicated support for exam anxiety, concentration issues, screen addiction, career transitions, and cognitive enhancement.',
    overview: 'Modern students face unprecedented academic and social stressors. The Student Wellness Centre provides a confidential workspace for students to master stress, overcome peer pressure, eliminate screen addiction, and discover peak cognitive study pathways.',
    symptoms: [
      'Severe exam dread, blackouts during tests, or chronic study avoidance',
      'Compulsive phone checking, gaming addiction, or loss of sleep over social media',
      'Confusion regarding streams and career choice alignments',
      'Peer exclusion, lack of confidence, or bullying-related trauma'
    ],
    treatment: [
      'Cognitive study maps and memory enhancement training',
      'Digital Detox planning and behavior modification plans',
      'Standardized Aptitude, Interest, and Personality testing',
      'Academic Stress inoculation workshops'
    ],
    faqs: [
      { question: 'Can students visit alone or do they require parental presence?', answer: 'While parents are strongly encouraged to participate in initial stages, high school and college students can initiate preliminary consultations confidentially.' }
    ]
  },
  {
    id: 'corporate-mental-health',
    title: 'Corporate Mental Health',
    icon: 'Briefcase',
    description: 'Workplace burnout intervention, leadership stress resilience programs, and corporate employee wellness audits.',
    overview: 'A healthy corporate culture fuels innovation and retention. We provide evidence-based mental health programs for corporations, consisting of diagnostic stress audits, leadership psychological resilience coaching, and rapid-response intervention schemes for employee burnouts.',
    symptoms: [
      'Widespread team burnout, low productivity, and high absenteeism',
      'Hostile communication channels or management friction',
      'Critical incident trauma in the workplace',
      'High attrition rates connected to work stress indices'
    ],
    treatment: [
      'Employee Assistance Programs (EAP) implementation',
      'Mindfulness at Work structured series',
      'Executive leadership psychological resilience coaching',
      'Workplace Environmental Stress audits'
    ],
    faqs: [
      { question: 'How can our corporation set up an audit or wellness contract?', answer: 'You can request a corporate consultation. Our experts will design a custom framework aligning with your business goals.' }
    ]
  }
];

export const ASSESSMENTS: PsychologicalAssessment[] = [
  {
    id: 'iq-assessment',
    name: 'IQ Assessment',
    icon: 'Cpu',
    tagline: 'Standardized quantitative evaluation of intellectual potential and learning capacities.',
    overview: 'Using gold-standard tests, we measure verbal, non-verbal, fluid reasoning, working memory, and cognitive processing speed to draw a precise map of an individual\'s intelligence.',
    targetAudience: 'Children with academic difficulty, gifted students seeking accelerated curriculums, and clinical patients requiring neurological baseline tests.',
    symptomsAddressed: [
      'Academic underachievement or developmental delays',
      'Difficulty matching school pace or extreme giftedness characteristics',
      'Neurological baseline mapping for cognitive decline'
    ],
    process: [
      'Clinical pre-test clinical interview to build rapport',
      'Standardized administration of WAIS-IV or WISC-V tests',
      'Detailed quantitative calculations and cognitive profile parsing',
      'Customized feedback session with a detailed recommendations booklet'
    ],
    duration: '2.5 to 3 Hours (excluding analysis)',
    deliveryType: 'In-Person (strictly standardized)',
    faq: [
      { question: 'What is the minimum age for testing?', answer: 'IQ testing can be reliably conducted starting from 4 years of age using age-appropriate preschool test batteries.' }
    ]
  },
  {
    id: 'personality-assessment',
    name: 'Personality Assessment',
    icon: 'UserCheck',
    tagline: 'Deep scientific mapping of personality traits, defense mechanisms, and temperament.',
    overview: 'Our multi-dimensional personality profiling integrates objective scales with psychodynamic projective tools to provide deep clinical insights into individual traits, interpersonal dynamics, and clinical disorders.',
    targetAudience: 'Individuals seeking deep self-discovery, employees in leadership roles, or patients requiring differential clinical diagnostic validation.',
    symptomsAddressed: [
      'Chronic relationship patterns or emotional turbulence',
      'Difficulty in career alignment or workplace adaptabilities',
      'Underlying behavioral disorders or psychological conflicts'
    ],
    process: [
      'Clinical consultation on goals and emotional background',
      'Objective testing via MMPI-3 or MCMI-IV',
      'Projective profiling via Rorschach Inkblot (Exner System) or TAT',
      'Synthesized reporting highlighting behavioral trends and growth paths'
    ],
    duration: '3 to 4 Hours (divided if necessary)',
    deliveryType: 'In-Person or Hybrid',
    faq: [
      { question: 'Is a personality test helpful if I don\'t have a mental illness?', answer: 'Absolutely. It is highly beneficial for personal growth, career navigation, improving emotional intelligence, and resolving marital relationship patterns.' }
    ]
  },
  {
    id: 'neuropsychological-assessment',
    name: 'Neuropsychological Assessment',
    icon: 'BrainCircuit',
    tagline: 'Comprehensive cognitive mapping of attention, memory, executive functioning, and motor speed.',
    overview: 'This assessment is a specialized diagnostic process designed to understand the direct behavioral manifestations of brain function. It meticulously evaluates memory types, visual-spatial skills, sustained attention, and language.',
    targetAudience: 'Survivors of stroke, patients with traumatic brain injury (TBI), those displaying premature memory decline, or adults displaying symptoms of executive failure.',
    symptomsAddressed: [
      'Memory lapses, word-finding failures, or confusion post-trauma',
      'Loss of focus, planning failures, or visual-spatial coordination problems',
      'Changes in mood, emotional balance, or social conduct post-neurological illness'
    ],
    process: [
      'Consultation and review of neurological scans, reports, and medication histories',
      'Multi-test battery testing (Luria-Nebraska or PGIB)',
      'Cognitive strength and deficit profiling across 10 functional brain domains',
      'Tailored cognitive rehabilitation plan with detailed daily neuro-drills'
    ],
    duration: '3 to 5 Hours (typically split into two sessions)',
    deliveryType: 'In-Person (mandatory)',
    faq: [
      { question: 'Should we bring previous CT scans or MRI reports?', answer: 'Yes. All prior neurological records, prescriptions, scan reports, and rehabilitation documents are extremely important for cross-referencing.' }
    ]
  },
  {
    id: 'adhd-assessment',
    name: 'ADHD Assessment',
    icon: 'Zap',
    tagline: 'Scientific analysis of attention, impulse control, and hyperactivity markers across settings.',
    overview: 'We offer an evidence-based clinical diagnostic path for ADHD, collecting multi-informant data, behavioral observation, and direct attentional computerized testing to avoid misdiagnosis.',
    targetAudience: 'Children displaying academic distress, hyperactive behaviors, and adults experiencing chronic forgetfulness, disorganization, and career underperformance.',
    symptomsAddressed: [
      'Inability to sustain focus during reading, study, or desk jobs',
      'Fidgeting, talking excessively, or acting on sudden impulses',
      'Chronic procrastination, clutter, or losing essential materials'
    ],
    process: [
      'Detailed developmental and behavioral history intake',
      'Observation and informant checklists (Vanderbilt / Conners scale)',
      'Computerized Attentional Continuous Performance Test (CPT)',
      'Analysis of behavioral and executive deficits to design coping structures'
    ],
    duration: '2 to 3 Hours',
    deliveryType: 'Hybrid (Online components available)',
    faq: [
      { question: 'Can adults be tested for ADHD?', answer: 'Yes, adult ADHD is a highly prevalent yet frequently missed diagnosis. We utilize adult-specific batteries and history tools to identify compensation patterns.' }
    ]
  },
  {
    id: 'autism-assessment',
    name: 'Autism Assessment',
    icon: 'Sparkles',
    tagline: 'Gold-standard evaluation of social interaction, sensory-motor patterns, and communication.',
    overview: 'We provide gold-standard diagnostic profiling for Autism Spectrum Conditions using observation and standardized interview schedules to create a compassionate map of neurodivergent styles.',
    targetAudience: 'Toddlers displaying speech delay or social isolation, school-age children struggling with social environments, and adults seeking self-understanding.',
    symptomsAddressed: [
      'Delayed or absent speech, or lack of eye contact',
      'Repetitive body motions (stimming) or extreme sensitivity to sound/light',
      'Difficulties initiating conversation or understanding social cues'
    ],
    process: [
      'Detailed developmental interview (Autism Diagnostic Interview-Revised format)',
      'Clinical play and social observation (ADOS-2 structures)',
      'Sensory-motor audit across multiple environments',
      'Integrated strength-focused report mapping sensory, social, and academic support'
    ],
    duration: '3 to 4 Hours',
    deliveryType: 'In-Person (mandatory)',
    faq: [
      { question: 'Do you use child-friendly rooms for this assessment?', answer: 'Yes. Our clinical space is designed to be child-friendly and low-stimulus, ensuring your child feels completely safe, playful, and comfortable.' }
    ]
  },
  {
    id: 'learning-disability-assessment',
    name: 'Learning Disability Assessment',
    icon: 'BookOpen',
    tagline: 'Detailed diagnostics for Dyslexia, Dysgraphia, and Dyscalculia with school certificate reports.',
    overview: 'Our Learning Disability Assessment focuses on identifying specific barriers to reading, spelling, writing, or mathematics despite average or high intelligence. We pinpoint processing gaps to establish school accommodations.',
    targetAudience: 'Students falling behind in specific academic subjects, showing intense frustration with reading/writing, or failing class tests.',
    symptomsAddressed: [
      'Slow, hesitant reading, or reversing letter shapes while writing (b/d, p/q)',
      'Extreme difficulty organizing thoughts on paper or persistent spelling errors',
      'Difficulty understanding basic numeric relations or memorizing math steps'
    ],
    process: [
      'Rule-out testing for vision, hearing, and intellectual impairment',
      'Detailed diagnostic testing of reading, spelling, writing, and math skills (NIMHANS SLD Battery)',
      'Verification of memory and spatial processing gaps',
      'Generation of formal RCI-certified educational reports for school board accommodations (CBSE, ICSE, State Boards)'
    ],
    duration: '3 to 4 Hours',
    deliveryType: 'In-Person',
    faq: [
      { question: 'Are these reports accepted by the CBSE school board for exam concessions?', answer: 'Yes. Our clinical psychologists are registered with the Rehabilitation Council of India (RCI). Our diagnostics and certificates fulfill all legal criteria for board accommodations (such as extra time, scribes, or calculator use).' }
    ]
  },
  {
    id: 'career-assessment',
    name: 'Career Assessment',
    icon: 'Compass',
    tagline: 'Scientific alignment of aptitude, intrinsic interests, and personality for stream selection.',
    overview: 'Avoid costly academic pivots by aligning a student\'s cognitive strengths, vocational interests, and core temperament using evidence-based assessment matrices.',
    targetAudience: 'Students in Class 8-12 deciding stream alignments, college students seeking professional career maps, or adults aiming for career pivots.',
    symptomsAddressed: [
      'Severe confusion regarding Choice of Humanities, Commerce, or Sciences',
      'Lack of motivation due to poor alignment with active study fields',
      'Desire to transition into a career matching core personality values'
    ],
    process: [
      'Intake career expectation profiling session',
      'Comprehensive aptitude battery (verbal, spatial, numerical, clerical, abstract reasoning)',
      'Standardized Interest inventory matching vocational paths',
      'Personal counselor debrief to build a long-term academic blueprint'
    ],
    duration: '2 to 3 Hours',
    deliveryType: 'Online or In-Person',
    faq: [
      { question: 'Does this test also measure aptitude for competitive exams?', answer: 'Yes. It maps specific quantitative, verbal, mechanical, and abstract reasoning capabilities, indicating compatibility with engineering, medicine, humanities, design, or business paths.' }
    ]
  },
  {
    id: 'memory-assessment',
    name: 'Memory Assessment',
    icon: 'Database',
    tagline: 'Specialized clinical diagnostic tests for mild cognitive impairment, dementia, and age-related decline.',
    overview: 'Using structured auditory, visual, spatial, and semantic memory recall tasks, we distinguish between standard age-related cognitive slow-downs and early-stage neurodegenerative conditions.',
    targetAudience: 'Senior citizens experiencing rapid recall issues, individuals post-neurological illness, or family members wishing to assess cognitive decline in seniors.',
    symptomsAddressed: [
      'Frequent disorientation regarding locations, dates, or family names',
      'Losing critical items or repeating questions within five minutes',
      'Difficulty handling financial transactions or cooking instructions'
    ],
    process: [
      'Screening via Mini-Mental State Exam (MMSE) / MoCA',
      'Detailed memory testing using Wechsler Memory Scale (WMS) or PGIBMS',
      'Differential diagnostics separating mood-induced memory fog (pseudodementia) from degenerative pathologies',
      'Cognitive support plan highlighting environmental adjustments and neuro-rehabilitation'
    ],
    duration: '1.5 to 2.5 Hours',
    deliveryType: 'In-Person or Hybrid',
    faq: [
      { question: 'Is forgetfulness always a sign of dementia?', answer: 'No. Memory slips can be caused by severe stress, clinical depression, thyroid dysfunction, B12 vitamin deficiency, or insomnia. Our assessment specifically isolates the root cause.' }
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'understanding-ocd',
    title: 'Deconstructing OCD: Why "Just Stop Thinking" Doesn\'t Work',
    excerpt: 'An evidence-based clinical guide on the neurobiological underpinnings of OCD and the science behind Exposure & Response Prevention (ERP) therapy.',
    content: `Obsessive-Compulsive Disorder (OCD) is widely misunderstood in popular culture. Often trivialized as a mere penchant for cleanliness or alignment, true OCD is a debilitating clinical condition characterized by persistent, intrusive, and highly distressing thoughts (obsessions) followed by repetitive behavioral or mental actions (compulsions) designed to neutralize the anxiety.

### The Neurobiology of OCD
At the neurological level, OCD involves hyper-connectivity within the cortico-striato-thalamo-cortical (CSTC) loops. This pathway, often called the brain's "brakes," gets stuck in an active state. The alarm system of the brain (the amygdala) tells the individual there is a catastrophic emergency, and the cortex cannot override this signal.

### Why Logic Fails
Many family members ask, "Why can't you just stop thinking about it?" The answer is that obsessions are involuntary. When an individual attempts to actively suppress a thought, the brain increases attention to it, a phenomenon known as the ironic process theory.

### The Standard Treatment: ERP
Exposure and Response Prevention (ERP), a specialized branch of Cognitive Behavioral Therapy, is the gold-standard psychological treatment for OCD:
1. **Exposure**: Patients are guided to intentionally enter situations that trigger their obsessions.
2. **Response Prevention**: Patients commit to refraining from performing the associated compulsive rituals.

Through prolonged exposure without rituals, the brain undergoes *habituation*—realizing that the catastrophic anxiety naturally peaks and decays on its own, without any ritual needed to save them. Over time, this literally rewires the CSTC pathways.

At The Mind Cushion, our certified experts specialize in crafting personalized ERP hierarchies, providing supportive guidance to help individuals reclaim their freedom from OCD cycles.`,
    category: 'OCD',
    author: 'Miss Soumya Sharma',
    date: '2026-05-15',
    readTime: '6 Min',
    image: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=600',
    tags: ['OCD', 'ERP Therapy', 'Cognitive Science', 'Clinical Interventions']
  },
  {
    id: 'biofeedback-for-stress',
    title: 'The Science of Self-Regulation: How Biofeedback Calms Your Nervous System',
    excerpt: 'Explore how monitoring physiological variables like Heart Rate Variability (HRV) lets you consciously control your sympathetic fight-or-flight triggers.',
    content: `In our high-stress modern workspaces, the nervous system often finds itself stuck in a constant state of sympathetic overdrive. We operate under chronic "fight-or-flight" signals, leading to high cortisol, shallow breathing, chronic tension headaches, and cardiac strain. 

Biofeedback is a revolutionary clinical technique that bridges the gap between the conscious mind and autonomic physiological processes.

### What is Biofeedback?
Normally, autonomic signals like heart rate, sweat gland activity, and muscle tension operate automatically. Biofeedback utilizes highly sensitive electronic sensors to monitor these autonomic indicators in real-time, translating them into visual waveforms and audio tones on a computer screen.

Once you can *see* your tension, your brain can learn to *control* it.

### Major Modalities of Biofeedback
1. **Heart Rate Variability (HRV)**: HRV measures the microscopic time differences between consecutive heartbeats. High HRV indicates a resilient, flexible parasympathetic nervous system. Biofeedback guides patients to breathe at their exact "resonance frequency" (typically 5.5 to 6 breaths per minute) to maximize HRV and instantly trigger a state of profound physiological calmness.
2. **Surface Electromyography (EMG)**: Measures muscle action potentials. Extremely useful for patients with stress-induced tension headaches, helping them discover and release hidden micro-tensions in the neck and jaw.
3. **Galvanic Skin Response (GSR)**: Tracks micro-sweating. Because sweat glands are controlled entirely by the sympathetic system, GSR provides an incredibly responsive mirror of mental stress or calm.

### Clinical Applications
Research shows that 8 to 12 sessions of structured biofeedback can dramatically reduce clinical panic symptoms, eliminate chronic tension migraines, lower blood pressure indices, and optimize sleep cycles. It is a completely drug-free, non-invasive therapeutic intervention that establishes lifelong stress resilience.

Dr. Richa Priyamvada at The Mind Cushion Bhopal has spearheaded biofeedback integration in Madhya Pradesh, establishing a state-of-the-art computer-aided training suite for children and adults.`,
    category: 'Stress',
    author: 'Dr. Richa Priyamvada',
    date: '2026-06-02',
    readTime: '5 Min',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=600',
    tags: ['Biofeedback', 'Stress Management', 'HRV', 'Neuroscience']
  },
  {
    id: 'understanding-adhd-childhood',
    title: 'More Than Just "Naughtiness": Identifying ADHD in School-Age Children',
    excerpt: 'Recognizing the signs of executive dysfunction in children and avoiding common behavioral misdiagnoses.',
    content: `When a child struggles to sit still, forgets to submit school homework, and constantly interrupts classmates, they are often labeled as "lazy," "rebellious," or "naughty." However, these behaviors are frequently the core symptoms of Attention-Deficit/Hyperactivity Disorder (ADHD), a neurodevelopmental condition centered on executive dysfunction.

### The ADHD Brain
ADHD is not a behavioral choice; it is a neurodevelopmental variation. Functional MRI scans show that children with ADHD have delayed maturation in the prefrontal cortex—the region responsible for impulse control, focus, task prioritizing, and working memory. Furthermore, there is an altered distribution of dopamine, the neurotransmitter that signals motivation and reward.

### Key Signs to Observe
While hyperactivity is easy to notice, ADHD can manifest in several ways:
- **Inattentive Type**: Often missed as they are quiet. They daydream, struggle to follow multi-step instructions, lose homework materials, and make careless errors.
- **Hyperactive-Impulsive Type**: Constant squirming, running inside classrooms, talking excessively, blurting out answers before questions are finished, and acting without thinking of consequences.
- **Combined Type**: Displays both attentional and hyperactive patterns.

### The Danger of Misdiagnosis
Labeling a child as poorly behaved causes deep psychological scars, reducing self-esteem and increasing risk of childhood depression. Accurate, multi-informant assessment (involving clinical observations, cognitive testing, and parent-teacher feedback) is critical.

### Supportive Intervention Strategies
1. **Environmental Structuring**: Establish clear, visual schedules. Break school tasks into highly visual 15-minute segments.
2. **Positive Reinforcement**: Immediate, tangible rewards for task completion. Dopaminergic brains require immediate feedback.
3. **Parent and Teacher Collaborations**: Standardized school accommodations, such as front-row seating and simplified test worksheets.

Our Child Guidance Clinic at The Mind Cushion specializes in providing compassionate diagnostic profiles and integrated sensory-behavioral plans to help children discover their peak potential.`,
    category: 'Child Psychology',
    author: 'Dr. Richa Priyamvada',
    date: '2026-04-10',
    readTime: '7 Min',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600',
    tags: ['ADHD', 'Child Guidance', 'Parenting Tips', 'Behavior Modification']
  }
];

export const SITEMAP = {
  Home: '/',
  About: '/about',
  Team: '/team',
  Services: '/services',
  Assessments: '/assessments',
  Research: '/research',
  Blogs: '/blogs',
  Portal: '/portal',
  Contact: '/contact'
};
