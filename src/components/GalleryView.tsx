import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BrainCircuit, Compass, Sliders, Volume2, VolumeX, Eye, 
  HelpCircle, Activity, Info, Layers, HeartPulse, ChevronLeft, 
  ChevronRight, RotateCcw, BookOpen, AlertCircle, HelpCircle as HelpIcon,
  Sparkles, CheckCircle2, ShieldAlert
} from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  badge: string;
  accent: string;
  colorTheme: string;
  equipment: string[];
  protocols: string[];
  rciStatus: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'neuro-diagnostics',
    title: 'Neuro-Cognitive Assessment Suite',
    subtitle: 'Standardized Diagnostic & Evaluation Chamber',
    description: 'Equipped with computerized cognitive assessment suites, standardized performance-based tests, and high-fidelity diagnostic portfolios aligned with world-class clinical research networks.',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600',
    badge: 'RCI Standardized',
    accent: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    colorTheme: 'amber',
    equipment: [
      'Wechsler Adult Intelligence Scale (WAIS-IV)',
      'Luria-Nebraska Neuropsychological Battery (LNNB)',
      'Wisconsin Card Sorting Test (WCST)',
      'Bender Visual-Motor Gestalt Test-II',
      'PGI Memory Scale & Childhood IQ Profilers'
    ],
    protocols: [
      'Comprehensive dementia & cognitive decline profiles',
      'Specific Learning Disability (SLD) diagnostic evaluation',
      'Traumatic Brain Injury (TBI) localized impairment mapping',
      'Executive dysfunction profiling & baseline tracking'
    ],
    rciStatus: 'CRR Certified Diagnostic Workspace'
  },
  {
    id: 'biofeedback-lounge',
    title: 'Autonomic Biofeedback Lounge',
    subtitle: ' Madhya Pradesh’s Spearheaded Retraining Hub',
    description: 'A quiet clinical space combining computerized physiological monitoring with state-of-the-art sensory-feedback devices to train autonomic nervous system self-regulation.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
    badge: 'First in Central India',
    accent: 'text-teal-500 bg-teal-500/10 border-teal-500/20',
    colorTheme: 'teal',
    equipment: [
      'Computer-Aided HRV (Heart Rate Variability) Monitors',
      'Surface Electromyography (EMG) Neuromuscular Sensors',
      'Galvanic Skin Response (GSR) Galvanometers',
      'Respiration Waveform Pneumograph Belts',
      'Cohesive Acoustic Brain-wave Synchronizers'
    ],
    protocols: [
      'Parasympathetic activation & vagal tone conditioning',
      'Sympathetic hyper-arousal de-escalation for Panic/Anxiety',
      'Neuromuscular tension feedback for psychosomatic strain',
      'Migraine and psychophysiological stress conditioning'
    ],
    rciStatus: ' RCI-Supervised Non-Pharmacological Training Suite'
  },
  {
    id: 'pediatric-sensory',
    title: 'Sensory Integration & Child Unit',
    subtitle: 'Low-Stimulus Pediatric Development Suite',
    description: 'Designed as a soothing sensory-safe hub to conduct standardized developmental, learning, ADHD, and autistic spectrum assessments using positive behavioral reinforcement models.',
    image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=600',
    badge: 'Pediatric Care',
    accent: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    colorTheme: 'indigo',
    equipment: [
      'VCS & Proprioceptive Tactile Stimulation Panels',
      'Developmental Learning blocks & Motor Coordination Units',
      'Childhood Autism Rating Scale (CARS-2) Portfolios',
      'Conners-3 ADHD Rating Diagnostic Test Suites',
      'Calming fiber-optic visual sensory columns'
    ],
    protocols: [
      'Early Childhood sensory processing & modulation profiles',
      'Dyslexia, Dysgraphia & Dyscalculia (SLD) identification',
      'Pediatric Behavior Modification and social skill mapping',
      'Targeted attention-deficit cognitive stamina training'
    ],
    rciStatus: 'Standardized Child Guidance Environment'
  },
  {
    id: 'cbt-erp-zone',
    title: 'Psychotherapy & ERP Chamber',
    subtitle: 'Acoustically-Insulated Private Healing Suite',
    description: 'High-isolation psychotherapy sanctuary designed for deep cognitive restructuring, systematic desensitization, and specialized Exposure & Response Prevention (ERP) for obsessive-compulsive distress.',
    image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=600',
    badge: 'High-Privacy CBT',
    accent: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    colorTheme: 'rose',
    equipment: [
      'Double-Insulated Acoustic Treatment Wall Panels',
      'Therapeutic Ergonomic Recliners for relaxation cycles',
      'ERP Systematic Distress Hierarchy Builders',
      'White-Noise Sound Field Purifiers',
      'Digital Distress Protocol Tracking Consoles'
    ],
    protocols: [
      'Standardized Exposure & Response Prevention (ERP)',
      'Trauma-Focused Cognitive Behavioral Therapy (TF-CBT)',
      'Marital and Restructured Family Attachment Therapy',
      'Systematic Desensitization and imaginal exposure loops'
    ],
    rciStatus: 'Licensed Psychotherapeutic Lounge'
  },
  {
    id: 'neuro-rehab',
    title: 'Stroke & Neuro-Rehab Workstation',
    subtitle: 'Cognitive Retraining & Recovery Suite',
    description: 'A non-pharmacological station specializing in post-stroke rehabilitation, memory retrieval, executive skills retraining, and cognitive recovery following neurological injury or COVID brain fog.',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600',
    badge: 'Clinical Neuro-Rehab',
    accent: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    colorTheme: 'emerald',
    equipment: [
      'Computer-aided Cognitive Retraining Software Suite',
      'Non-invasive Transcranial Direct Current Stimulation (tDCS)',
      'Memory Consolidation Workbook Portfolios',
      'Fine Motor-Cognitive Coordination Boards',
      'Dual-task reaction time feedback analyzers'
    ],
    protocols: [
      'Post-stroke vascular dementia cognitive remediation',
      'Aphasia and post-injury linguistic retraining',
      'Attention, concentration and work-stamina rebuilding',
      'Post-viral neurological fog clinical de-escalation'
    ],
    rciStatus: 'Advanced Neuropsychological Recovery Cell'
  },
  {
    id: 'neuroscience-library',
    title: 'Neuroscience Research & Library',
    subtitle: 'Academic Cohort & Seminar Archive Hub',
    description: 'Our scientific repository containing DSM-5-TR reference papers, RCI guidelines, international neuro-remediation journals, and training portfolios for academic cohorts and professional interns.',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=600',
    badge: 'Academic Research',
    accent: 'text-sky-500 bg-sky-500/10 border-sky-500/20',
    colorTheme: 'sky',
    equipment: [
      'DSM-5-TR, ICD-11, and RCI Reference Archives',
      'TMC Academic Cohort Seminar Case-Study Records',
      'Scientific Neuropsychological Journal Subscriptions',
      'Interactive Clinical Case-Study Presentation Screens',
      'Historical Clinical Psychology Reference Vault'
    ],
    protocols: [
      'Structured academic cohort training programs',
      'Multi-expert diagnostic review circles',
      'Standardized diagnostic battery calibration tests',
      'Clinical trial and research data cataloging'
    ],
    rciStatus: 'Academic Triage & Clinical Education Center'
  }
];

interface BrainLobe {
  id: string;
  name: string;
  description: string;
  tests: string[];
  therapies: string[];
  coordinates: string; // for visual mapping
  color: string;
}

const BRAIN_LOBES: BrainLobe[] = [
  {
    id: 'frontal',
    name: 'Frontal Lobe',
    description: 'Command center for executive cognitive controls, including abstract planning, cognitive flexibility, behavioral regulation, decision-making, and verbal expression.',
    tests: [
      'Wisconsin Card Sorting Test (WCST) — measures mental flexibility',
      'Stroop Color & Word Test — measures cognitive inhibition',
      'Tower of London Test (DX) — measures planning & sequence reasoning',
      'Trail Making Test (Part B) — measures set-shifting speeds'
    ],
    therapies: [
      'Cognitive Retraining Modules (attention, working memory focus)',
      'Executive Skills training (structuring, goal setting)',
      'Behavioral activation and impulse modulation therapy'
    ],
    coordinates: 'M 150,110 C 220,90 280,120 280,180 C 280,240 210,240 180,240 C 150,240 120,210 120,170 C 120,130 130,110 150,110 Z',
    color: 'fill-emerald-500/20 stroke-emerald-500'
  },
  {
    id: 'temporal',
    name: 'Temporal Lobe',
    description: 'Responsible for declarative long-term memory encoding, emotional modulation, auditory processing, and language comprehension.',
    tests: [
      'Wechsler Memory Scale (WMS-IV) — measures visual & verbal memory',
      'Rey Auditory Verbal Learning Test (RAVLT) — measures verbal retention',
      'PGI Memory Scale — standardized Indian protocol for retrieval assessment',
      'Benton Visual Retention Test'
    ],
    therapies: [
      'Memory consolidation and mnemonic cueing strategies',
      'Auditory-verbal retention retraining exercises',
      'Exposure & Response Prevention (ERP) for emotional processing'
    ],
    coordinates: 'M 180,240 C 210,240 280,240 280,180 C 290,210 290,250 250,280 C 210,310 170,290 150,280 C 150,270 170,250 180,240 Z',
    color: 'fill-amber-500/20 stroke-amber-500'
  },
  {
    id: 'parietal',
    name: 'Parietal Lobe',
    description: 'Processes spatial layouts, sensory integration (tactile, proprioception), coordination, and symbolic calculations.',
    tests: [
      'Rey-Osterrieth Complex Figure Test (Copy) — visuo-spatial synthesis',
      'Block Design Subtest — assesses executive structural synthesis',
      'Tactile Recognition and stereognosis batteries',
      'LNNB Spatial-Motor Organization protocols'
    ],
    therapies: [
      'Visuo-spatial orientation retraining and cognitive maps',
      'Sensory Integration therapy swing and tactile drills',
      'Dyscalculia specialized structural rehabilitation'
    ],
    coordinates: 'M 280,120 C 330,140 370,180 370,220 C 370,250 330,260 280,240 C 280,180 280,120 280,120 Z',
    color: 'fill-indigo-500/20 stroke-indigo-500'
  },
  {
    id: 'occipital',
    name: 'Occipital Lobe',
    description: 'Primary visual processor responsible for decoding shape, color, motion, visual patterns, and visual memory.',
    tests: [
      'Bender Visual-Motor Gestalt Test-II — measures motor coordination',
      'Visual Object and Space Perception Battery (VOSP)',
      'Visual Pattern recognition trials',
      'Line Bisection test for visual neglect'
    ],
    therapies: [
      'Neuro-optometric cognitive rehabilitation exercises',
      'Visual search training & spatial field compensation',
      'Object recognition and visual memory reinforcement'
    ],
    coordinates: 'M 370,220 C 390,240 380,280 340,290 C 310,290 290,280 280,240 C 330,260 370,250 370,220 Z',
    color: 'fill-rose-500/20 stroke-rose-500'
  }
];

export default function GalleryView() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [perspective, setPerspective] = useState(1000);
  const [radius, setRadius] = useState(300);
  const [rotation, setRotation] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [activeLobe, setActiveLobe] = useState<BrainLobe | null>(BRAIN_LOBES[0]);
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);
  
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Synchronize 3D Rotation with index
  useEffect(() => {
    const totalItems = GALLERY_ITEMS.length;
    const anglePerItem = 360 / totalItems;
    setRotation(-currentIndex * anglePerItem);
  }, [currentIndex]);

  // Autoplay Effect
  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  // Handle ambient tone playing (low parasympathetic sine wave)
  useEffect(() => {
    if (isSoundEnabled) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        // 136.1 Hz (Om Frequency / calming tone)
        osc.frequency.setValueAtTime(136.1, ctx.currentTime);

        // Low volume to keep it purely atmospheric and non-intrusive
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.015, ctx.currentTime + 1.5);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        oscillatorRef.current = osc;
        gainNodeRef.current = gain;
      } catch (err) {
        console.error("Web Audio initialization failed: ", err);
      }
    } else {
      stopAudio();
    }

    return () => {
      stopAudio();
    };
  }, [isSoundEnabled]);

  const stopAudio = () => {
    if (gainNodeRef.current && audioCtxRef.current) {
      try {
        gainNodeRef.current.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 0.5);
        setTimeout(() => {
          if (oscillatorRef.current) {
            oscillatorRef.current.stop();
            oscillatorRef.current.disconnect();
          }
          if (audioCtxRef.current) {
            audioCtxRef.current.close();
          }
          oscillatorRef.current = null;
          audioCtxRef.current = null;
          gainNodeRef.current = null;
        }, 500);
      } catch (e) {
        // Silently capture audio close crashes
      }
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const activeItem = GALLERY_ITEMS[currentIndex];

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-6 sm:px-12 font-sans overflow-x-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Title & Introduction Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-brand-teal/10 border border-brand-teal/20 px-3.5 py-1 rounded-full text-[10px] font-bold text-brand-teal uppercase tracking-widest font-mono shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
            <span>Standardized Virtual Tour</span>
          </div>
          <h1 className="font-serif text-3.5xl sm:text-4xl md:text-5xl font-extrabold text-brand-charcoal leading-tight tracking-tight">
            TMC 3D Interactive Exhibit
          </h1>
          <div className="w-12 h-[1.5px] bg-brand-gold mx-auto mt-4"></div>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-light">
            Step inside <span className="font-semibold text-brand-teal">The Mind Cushion (TMC) Bhopal</span>. Rotate our clinical suites, adjust the perspective parameters to inspect diagnostic toolkits, or interact with our localized neurological brain map to review RCI-registered standardized evaluation diagnostics.
          </p>
        </div>

        {/* 3D EXHIBIT SECTION */}
        <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl overflow-hidden min-h-[580px] flex flex-col items-center justify-between">
          {/* Ambient Lighting & Starry Particles */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-slate-800/60 via-slate-950 to-slate-950 pointer-events-none" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-teal/[0.04] rounded-full blur-3xl pointer-events-none" />

          {/* Interactive controls (Sound/Autoplay/Perspective Mode) */}
          <div className="relative z-10 w-full flex flex-wrap gap-4 items-center justify-between border-b border-slate-800/80 pb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-800/90 rounded-xl border border-slate-700 text-brand-gold">
                <BrainCircuit className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400 block">Active Suite</span>
                <h3 className="text-white font-serif text-sm font-bold">{activeItem.title}</h3>
              </div>
            </div>

            {/* Sound & Autoplay selectors */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setIsSoundEnabled(!isSoundEnabled)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-[10px] font-mono uppercase font-bold transition-all cursor-pointer ${
                  isSoundEnabled 
                    ? 'bg-brand-teal text-white border-brand-teal shadow-md' 
                    : 'bg-slate-800/50 hover:bg-slate-800 text-slate-400 border-slate-700/60'
                }`}
                title="Calming soundscape oscillator"
              >
                {isSoundEnabled ? <Volume2 className="w-3.5 h-3.5 animate-bounce" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{isSoundEnabled ? 'Ambient: 136Hz' : 'Mute Tone'}</span>
              </button>

              <button
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-[10px] font-mono uppercase font-bold transition-all cursor-pointer ${
                  isAutoPlay 
                    ? 'bg-brand-gold text-slate-950 border-brand-gold font-black shadow-md animate-pulse' 
                    : 'bg-slate-800/50 hover:bg-slate-800 text-slate-400 border-slate-700/60'
                }`}
              >
                <Compass className={`w-3.5 h-3.5 ${isAutoPlay ? 'animate-spin' : ''}`} />
                <span>{isAutoPlay ? 'Auto-Rotate ON' : 'Manual View'}</span>
              </button>
            </div>
          </div>

          {/* 3D PERSPECTIVE STAGE */}
          <div className="relative w-full h-[320px] flex items-center justify-center select-none overflow-hidden mt-6">
            <div 
              className="relative w-full h-full flex items-center justify-center"
              style={{ perspective: `${perspective}px` }}
            >
              {/* Inner 3D Container Wheel */}
              <div 
                className="relative w-[280px] sm:w-[320px] h-[210px] transition-transform duration-700 ease-out"
                style={{ 
                  transform: `rotateY(${rotation}deg)`, 
                  transformStyle: 'preserve-3d'
                }}
              >
                {GALLERY_ITEMS.map((item, idx) => {
                  const anglePerItem = 360 / GALLERY_ITEMS.length;
                  const itemRotation = idx * anglePerItem;
                  const isCurrent = idx === currentIndex;
                  
                  return (
                    <div
                      key={item.id}
                      onClick={() => setCurrentIndex(idx)}
                      className="absolute inset-0 cursor-pointer transition-all duration-500 hover:scale-[1.02]"
                      style={{
                        transform: `rotateY(${itemRotation}deg) translateZ(${radius}px)`,
                        transformStyle: 'preserve-3d',
                        backfaceVisibility: 'visible',
                        opacity: isCurrent ? 1 : 0.22,
                        filter: isCurrent ? 'none' : 'blur(1px) brightness(0.6)',
                        zIndex: isCurrent ? 50 : 10
                      }}
                    >
                      {/* Standard Clinical Card Visual */}
                      <div className="w-full h-full bg-slate-950 rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl flex flex-col relative group">
                        
                        {/* Clinical Room Image with high-contrast overlay */}
                        <div className="w-full h-[125px] overflow-hidden relative">
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                          <span className={`absolute top-2.5 left-2.5 text-[8.5px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-md border ${item.accent}`}>
                            {item.badge}
                          </span>
                        </div>

                        {/* Text Block inside Card */}
                        <div className="p-3.5 bg-slate-950 flex-1 flex flex-col justify-between">
                          <div>
                            <span className="text-[8px] font-mono uppercase tracking-wider text-slate-400 block leading-none">{item.subtitle}</span>
                            <h4 className="text-white font-serif text-[11px] font-bold mt-1 line-clamp-1">{item.title}</h4>
                          </div>
                          
                          {/* Indicator line */}
                          <div className={`h-[1.5px] w-8 rounded-full ${
                            idx === 0 ? 'bg-amber-500' :
                            idx === 1 ? 'bg-teal-500' :
                            idx === 2 ? 'bg-indigo-500' :
                            idx === 3 ? 'bg-rose-500' :
                            idx === 4 ? 'bg-emerald-500' : 'bg-sky-500'
                          }`} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* NAVIGATION BUTTONS */}
          <div className="relative z-10 flex items-center justify-center gap-4 mt-4">
            <button
              onClick={handlePrev}
              className="p-2.5 bg-slate-800/95 border border-slate-700 hover:border-brand-gold text-slate-300 hover:text-white rounded-xl transition-all cursor-pointer hover:scale-105 active:scale-95 shadow-md"
              title="Previous Suite"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
              Suite {currentIndex + 1} of {GALLERY_ITEMS.length}
            </span>

            <button
              onClick={handleNext}
              className="p-2.5 bg-slate-800/95 border border-slate-700 hover:border-brand-gold text-slate-300 hover:text-white rounded-xl transition-all cursor-pointer hover:scale-105 active:scale-95 shadow-md"
              title="Next Suite"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* PARAMETER CONFIGURATION SLIDERS */}
          <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-950/40 border border-slate-800/50 p-4 rounded-2xl mt-8">
            {/* Perspective Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[9px] font-mono uppercase tracking-widest text-slate-400">
                <span className="flex items-center gap-1"><Sliders className="w-3 h-3 text-brand-gold" /> Perspective Depth</span>
                <span className="text-white font-bold">{perspective}px</span>
              </div>
              <input 
                type="range"
                min="500"
                max="2000"
                step="50"
                value={perspective}
                onChange={(e) => setPerspective(Number(e.target.value))}
                className="w-full accent-brand-teal cursor-pointer h-1 rounded-lg bg-slate-800"
              />
            </div>

            {/* Radius Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[9px] font-mono uppercase tracking-widest text-slate-400">
                <span className="flex items-center gap-1"><Compass className="w-3 h-3 text-brand-gold" /> Radial Spread</span>
                <span className="text-white font-bold">{radius}px</span>
              </div>
              <input 
                type="range"
                min="180"
                max="450"
                step="10"
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full accent-brand-teal cursor-pointer h-1 rounded-lg bg-slate-800"
              />
            </div>

            {/* Reset Slider Configuration */}
            <div className="flex items-end justify-center md:justify-end">
              <button
                onClick={() => {
                  setPerspective(1000);
                  setRadius(300);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800/70 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700/60 rounded-xl text-[9px] font-mono uppercase font-bold transition-all cursor-pointer w-full md:w-auto justify-center"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Parameters</span>
              </button>
            </div>
          </div>
        </div>

        {/* DETAILED ACTIVE SUITE OVERVIEW (Dynamic Information) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Diagnostic specifications */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-brand-sage/20 shadow-xs flex flex-col justify-between">
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-brand-teal bg-brand-teal/5 border border-brand-teal/10 px-2.5 py-1 rounded-md">
                  Active Suite Specifications
                </span>
                <h2 className="text-2xl font-serif font-extrabold text-brand-charcoal mt-2 leading-tight">
                  {activeItem.title}
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm font-light leading-relaxed">
                  {activeItem.description}
                </p>
              </div>

              {/* Grid split for instruments and clinical protocols */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {/* Certified Instruments */}
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 text-slate-800 border-b border-slate-100 pb-1.5">
                    <Layers className="w-4 h-4 text-brand-gold" />
                    <h4 className="text-[11px] font-bold uppercase tracking-wider font-mono">Standardized Instruments</h4>
                  </div>
                  <ul className="space-y-2.5">
                    {activeItem.equipment.map((eq, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-600 leading-normal font-light">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal shrink-0 mt-0.5" />
                        <span>{eq}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Clinical Protocols */}
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 text-slate-800 border-b border-slate-100 pb-1.5">
                    <Activity className="w-4 h-4 text-brand-teal" />
                    <h4 className="text-[11px] font-bold uppercase tracking-wider font-mono">Clinical Protocols</h4>
                  </div>
                  <ul className="space-y-2.5">
                    {activeItem.protocols.map((pr, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-600 leading-normal font-light">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0 mt-1.5" />
                        <span>{pr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* RCI Accreditation Footer */}
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] text-slate-400 font-mono">{activeItem.rciStatus}</span>
              </div>
              <span className="text-[10px] text-brand-teal font-bold tracking-wider font-mono uppercase bg-brand-teal/5 px-2 py-0.5 rounded-md">
                TMC Bhopal Standard
              </span>
            </div>
          </div>

          {/* Clinical Image Full Block */}
          <div className="lg:col-span-5 bg-slate-900 rounded-3xl overflow-hidden relative border border-slate-800 shadow-lg min-h-[350px]">
            <img 
              src={activeItem.image} 
              alt={activeItem.title} 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-2">
              <span className="text-[9px] font-mono text-brand-gold uppercase tracking-widest block font-bold">Clinical Workspace</span>
              <h3 className="text-white font-serif text-lg font-bold leading-tight">{activeItem.title}</h3>
              <p className="text-slate-300 text-[10.5px] font-light leading-normal line-clamp-2">
                {activeItem.subtitle} — Integrated within our primary treatment workflow in Madhya Pradesh.
              </p>
            </div>
          </div>
        </div>

        {/* NEURO-DIAGNOSTIC BRAIN LOBE MAP */}
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-brand-sage/20 shadow-xs space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="space-y-1">
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-brand-teal bg-brand-teal/5 border border-brand-teal/10 px-2.5 py-1 rounded-md">
                Interactive Brain Mapping
              </span>
              <h2 className="text-2xl font-serif font-extrabold text-brand-charcoal mt-1">
                Localized Cognitive Assessment Map
              </h2>
              <p className="text-slate-500 text-xs font-light">
                Click different lobes of the neurological layout to explore localized diagnostic tests used at The Mind Cushion.
              </p>
            </div>
            
            {/* Legend indicators */}
            <div className="flex flex-wrap gap-2.5 text-[9px] font-mono uppercase font-bold tracking-wider">
              {BRAIN_LOBES.map((lobe) => (
                <button
                  key={lobe.id}
                  onClick={() => setActiveLobe(lobe)}
                  className={`px-3 py-1 rounded-md border transition-all cursor-pointer ${
                    activeLobe?.id === lobe.id
                      ? lobe.id === 'frontal' ? 'bg-emerald-500 text-white border-emerald-500' :
                        lobe.id === 'temporal' ? 'bg-amber-500 text-white border-amber-500' :
                        lobe.id === 'parietal' ? 'bg-indigo-500 text-white border-indigo-500' :
                        'bg-rose-500 text-white border-rose-500'
                      : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {lobe.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive Brain Map (Vector SVG) */}
            <div className="lg:col-span-5 flex justify-center items-center p-4 bg-slate-50 rounded-2xl border border-slate-100/80">
              <div className="relative w-full max-w-[320px]">
                <svg viewBox="0 0 500 400" className="w-full h-auto drop-shadow-xl select-none">
                  {/* Outer Head Shadow Silhouette */}
                  <path 
                    d="M 100,200 C 100,100 200,60 300,60 C 400,60 420,130 420,200 C 420,270 400,320 370,330 C 340,340 310,340 300,350 C 290,360 280,380 270,380 C 260,380 250,330 200,330 C 150,330 100,300 100,200 Z" 
                    className="fill-slate-100 stroke-slate-200/80 stroke-2"
                  />
                  {/* Stem/Cerebellum Outline (Lower back) */}
                  <ellipse cx="320" cy="300" rx="40" ry="25" className="fill-slate-200 stroke-slate-300" />
                  <path d="M 270,320 L 275,380 L 290,380 L 285,320 Z" className="fill-slate-300 stroke-slate-400" />

                  {/* Lobes mapping */}
                  {BRAIN_LOBES.map((lobe) => {
                    const isSelected = activeLobe?.id === lobe.id;
                    return (
                      <path
                        key={lobe.id}
                        d={lobe.coordinates}
                        onClick={() => setActiveLobe(lobe)}
                        className={`transition-all duration-300 cursor-pointer stroke-2 ${lobe.color} ${
                          isSelected ? 'fill-opacity-80 stroke-[3px] scale-[1.01] drop-shadow-md' : 'hover:fill-opacity-50'
                        }`}
                        style={{ transformOrigin: '250px 200px' }}
                      />
                    );
                  })}

                  {/* Brain Stem & Labels */}
                  <text x="250" y="200" textAnchor="middle" className="font-serif text-[11px] font-extrabold fill-slate-700/60 tracking-wider pointer-events-none">NEURO-LOBAL</text>
                  <text x="250" y="215" textAnchor="middle" className="font-mono text-[8px] font-bold fill-slate-400 uppercase tracking-widest pointer-events-none">Diagnostic Grid</text>
                </svg>
              </div>
            </div>

            {/* Information specifications for selected lobe */}
            <div className="lg:col-span-7 space-y-6">
              {activeLobe ? (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${
                        activeLobe.id === 'frontal' ? 'bg-emerald-500' :
                        activeLobe.id === 'temporal' ? 'bg-amber-500' :
                        activeLobe.id === 'parietal' ? 'bg-indigo-500' : 'bg-rose-500'
                      }`} />
                      <h3 className="font-serif text-xl font-bold text-brand-charcoal">{activeLobe.name} Evaluation</h3>
                    </div>
                    <p className="text-slate-500 text-xs font-light leading-relaxed">
                      {activeLobe.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                    {/* Diagnostic Batteries */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-slate-800 pb-1.5 border-b border-slate-100">
                        <BookOpen className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                        <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider">Diagnostic Batteries</h4>
                      </div>
                      <ul className="space-y-2.5">
                        {activeLobe.tests.map((test, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-600 leading-normal font-light">
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal shrink-0 mt-0.5" />
                            <span>{test}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Rehabilitation & Retraining */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-slate-800 pb-1.5 border-b border-slate-100">
                        <HeartPulse className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                        <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider">Clinical Retraining</h4>
                      </div>
                      <ul className="space-y-2.5">
                        {activeLobe.therapies.map((therapy, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-600 leading-normal font-light">
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 shrink-0" />
                            <span>{therapy}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center text-slate-400 space-y-2">
                  <AlertCircle className="w-8 h-8 text-slate-300" />
                  <p className="text-xs font-mono">Select a brain region to map clinical diagnostic tools.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* FACILITY FAQS */}
        <div className="bg-slate-100 rounded-3xl p-6 sm:p-8 border border-slate-200/60 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="space-y-2 col-span-1">
            <div className="p-2 bg-white rounded-xl border border-slate-200/50 inline-block text-brand-teal shadow-xs">
              <HelpIcon className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-bold text-brand-charcoal">FAQ: Clinic Environment</h4>
            <p className="text-slate-500 text-[11px] font-light leading-relaxed">
              Understand our licensing, safety frameworks, and diagnostic compliance standards.
            </p>
          </div>

          <div className="space-y-4 md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-4.5 rounded-2xl border border-slate-200/30 shadow-xs space-y-1.5">
              <h5 className="text-[11px] font-bold text-slate-800 uppercase tracking-wide">Are all tests RCI licensed?</h5>
              <p className="text-slate-500 text-[10.5px] font-light leading-relaxed">
                Yes, every assessment battery utilized within our clinic holds complete copyright, standard validations, and is administered only by certified RCI-licensed professionals (CRR holders).
              </p>
            </div>
            <div className="bg-white p-4.5 rounded-2xl border border-slate-200/30 shadow-xs space-y-1.5">
              <h5 className="text-[11px] font-bold text-slate-800 uppercase tracking-wide">Can we request specific test sets?</h5>
              <p className="text-slate-500 text-[10.5px] font-light leading-relaxed">
                Specific diagnostics are determined following a standard Clinical Triage Intake or Doctor Referral to prevent bias and maintain standardization of experimental metrics.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
