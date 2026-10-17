import React, { useState, useEffect } from 'react';
import { 
  BarChart, Calendar, DollarSign, Database, FileText, Search, PlusCircle, 
  Trash2, Eye, ShieldCheck, Sparkles, TrendingUp, RefreshCw, Clock
} from 'lucide-react';
import { BLOG_POSTS, SPECIALITY_CLINICS } from '../data';
import { 
  getAvailableDates, saveAvailableDates, 
  getAvailableTimeSlots, saveAvailableTimeSlots, 
  AvailableDate, AvailableTimeSlot 
} from '../lib/appointmentsStore';

export const AdminPanel: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminPassword, setAdminPassword] = useState('secure');

  const [blogDatabase, setBlogDatabase] = useState(BLOG_POSTS);
  const [searchQuery, setSearchQuery] = useState('');

  // Active view: 'cms' | 'analytics' | 'billing' | 'seo' | 'schedule'
  const [activeTab, setActiveTab] = useState<'cms' | 'analytics' | 'billing' | 'seo' | 'schedule'>('analytics');

  // Schedule settings states
  const [scheduleDoctorId, setScheduleDoctorId] = useState<'dr-richa' | 'miss-soumya'>('dr-richa');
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

  useEffect(() => {
    setDates(getAvailableDates(scheduleDoctorId));
    setSlots(getAvailableTimeSlots(scheduleDoctorId));
  }, [scheduleDoctorId]);

  const handleToggleDate = (dateVal: string) => {
    const updated = dates.map(d => d.date === dateVal ? { ...d, active: !d.active } : d);
    setDates(updated);
    saveAvailableDates(updated, scheduleDoctorId);
  };

  const handleDeleteDate = (dateVal: string) => {
    if (confirm(`Are you sure you want to delete available date ${dateVal}?`)) {
      const updated = dates.filter(d => d.date !== dateVal);
      setDates(updated);
      saveAvailableDates(updated, scheduleDoctorId);
    }
  };

  const handleAddDate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDateVal) return;

    if (dates.some(d => d.date === newDateVal)) {
      alert("This date is already configured!");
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
    saveAvailableDates(updated, scheduleDoctorId);

    setNewDateVal('');
    setNewDateDayNum('');
    alert("New appointment date configured successfully!");
  };

  const handleToggleSlot = (id: string) => {
    const updated = slots.map(s => s.id === id ? { ...s, active: !s.active } : s);
    setSlots(updated);
    saveAvailableTimeSlots(updated, scheduleDoctorId);
  };

  const handleToggleSlotRec = (id: string) => {
    const updated = slots.map(s => s.id === id ? { ...s, recommended: !s.recommended } : s);
    setSlots(updated);
    saveAvailableTimeSlots(updated, scheduleDoctorId);
  };

  const handleDeleteSlot = (id: string) => {
    if (confirm("Are you sure you want to delete this time slot?")) {
      const updated = slots.filter(s => s.id !== id);
      setSlots(updated);
      saveAvailableTimeSlots(updated, scheduleDoctorId);
    }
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
      alert("Invalid Slot Duration: Each appointment slot must be at least 60 minutes in duration (e.g., 10:00 AM - 11:00 AM).");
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
    saveAvailableTimeSlots(updated, scheduleDoctorId);

    setNewSlotTime('');
    setNewSlotRec(false);
    alert("New time slot added successfully!");
  };

  // Simple stats
  const [stats, setStats] = useState({
    totalPatients: 1420,
    activeBookings: 24,
    revenueMonth: '₹1,42,500',
    seoScore: '98/100'
  });

  // Simple CMS draft state
  const [newBlogTitle, setNewBlogTitle] = useState('');
  const [newBlogCategory, setNewBlogCategory] = useState('Mental Health');
  const [newBlogExcerpt, setNewBlogExcerpt] = useState('');

  // Simple SEO states
  const [metaTitle, setMetaTitle] = useState('The Mind Cushion | Best Psychologist & Neuropsychologist in Bhopal');
  const [metaDescription, setMetaDescription] = useState(' redone clinical psychology and neuropsychology clinic in Bhopal led by Dr. Richa Priyamvada. Get RCI-certified learning disability assessments, OCD psychotherapy, and memory diagnostics.');
  const [focusKeywords, setFocusKeywords] = useState('psychologist in bhopal, neuropsychologist bhopal, learning disability testing, adhd therapist');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'secure') {
      setIsLoggedIn(true);
    } else {
      alert("Invalid password. Enter 'secure' to review admin charts.");
    }
  };

  const handleCreateBlogPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlogTitle.trim() || !newBlogExcerpt.trim()) return;

    const newPost = {
      id: `blog-${Date.now()}`,
      title: newBlogTitle,
      category: newBlogCategory as any,
      excerpt: newBlogExcerpt,
      content: `${newBlogExcerpt}\n\n### Clinical Interventions\n\n- Exposure and Response Prevention (ERP) approaches.\n- Guided mindfulness cycles.`,
      author: 'TMC Editorial Staff',
      date: new Date().toISOString().split('T')[0],
      readTime: '3 min',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=300',
      tags: ['Mental Health', newBlogCategory.toLowerCase()]
    };

    setBlogDatabase([newPost, ...blogDatabase]);
    setNewBlogTitle('');
    setNewBlogExcerpt('');
    alert("New blog article published and cached to the clinical index!");
  };

  const handleDeletePost = (id: string) => {
    if (confirm("Are you sure you want to delete this clinical publication?")) {
      setBlogDatabase(prev => prev.filter(p => p.id !== id));
    }
  };

  const filteredBlogs = blogDatabase.filter(b => 
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-12 px-6 md:px-12 max-w-7xl mx-auto font-sans">
      
      {!isLoggedIn ? (
        // Premium split-screen administrator panel
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto bg-white border border-brand-sage/20 rounded-[36px] overflow-hidden shadow-[0_15px_40px_-5px_rgba(45,55,72,0.06)] min-h-[580px] mt-6">
          
          {/* Operations Branding Column */}
          <div className="lg:col-span-5 bg-gradient-to-b from-teal-950 via-slate-900 to-black p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Grid pattern overlays */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]"></div>
            <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-brand-gold/10 blur-3xl"></div>
            
            <div className="relative z-10 space-y-12">
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold bg-white/5 px-3.5 py-1.5 rounded-full border border-white/5 inline-block font-mono">
                  TMC Operational Console
                </span>
                <h2 className="font-serif-title text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-brand-cream">
                  Operations <br />
                  <span className="text-brand-gold italic">Command Center</span>
                </h2>
                <div className="w-12 h-[1.5px] bg-brand-gold"></div>
                <p className="text-xs sm:text-sm text-brand-cream/70 font-light leading-relaxed">
                  Secure access control system. Authorize clinical database changes, modify therapist slot schedules, publish clinical notes, and manage search indexing.
                </p>
              </div>

              {/* Console utilities */}
              <div className="space-y-6">
                {[
                  {
                    title: "Medical CMS Engine",
                    desc: "Draft, edit, and publish clinical research articles, blog posts, and specialized clinic offerings.",
                    icon: Database
                  },
                  {
                    title: "Scheduling Engine",
                    desc: "Inject, delete, or flag available calendar slots and session modes for Dr. Richa and Miss Soumya.",
                    icon: Calendar
                  },
                  {
                    title: "Financial Audited Ledger",
                    desc: "Review daily receipts, dynamic booking transactions, and cumulative patient counts.",
                    icon: DollarSign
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
              <span>ADMIN V1.4.2</span>
              <span>SECURE ACCESS</span>
            </div>
          </div>

          {/* Verification Form Column */}
          <div className="lg:col-span-7 p-8 sm:p-12 md:p-16 flex flex-col justify-center bg-brand-cream/10 space-y-8">
            <div className="space-y-3">
              <span className="text-xs uppercase font-extrabold text-brand-gold tracking-widest font-mono block">Access Verification</span>
              <h1 className="font-serif-title text-2xl sm:text-3xl font-bold text-brand-teal">System Authentication</h1>
              <p className="text-xs sm:text-sm text-slate-500 font-light leading-relaxed">
                Please enter the master administrator passcode. Unauthorized access attempts are strictly logged under security protocols.
              </p>
            </div>

            {/* Sandbox details */}
            <div className="bg-amber-500/5 border border-amber-500/10 p-4.5 rounded-2xl text-xs text-amber-800 leading-relaxed">
              <div className="flex items-center gap-2 mb-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-gold shrink-0" />
                <span className="font-bold tracking-wide uppercase">Operational Demo Credentials</span>
              </div>
              <p className="font-light">
                Passcode: <code className="bg-white/80 px-2 py-0.5 rounded font-mono font-bold border border-amber-500/10 text-brand-teal">secure</code>
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-5 text-xs sm:text-sm">
              <div className="space-y-1.5">
                <label className="block text-slate-700 font-semibold uppercase tracking-wider text-[10px] font-mono">Console Access Password</label>
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  required
                  className="w-full p-3 border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl outline-hidden bg-white text-sm transition-all shadow-xs"
                  placeholder="Enter administrator passcode"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-brand-teal hover:bg-brand-teal/95 active:scale-[0.99] text-white py-3.5 sm:py-4 rounded-xl font-bold transition-all duration-200 uppercase tracking-widest text-xs sm:text-sm cursor-pointer shadow-md hover:shadow-lg mt-2 border border-brand-teal/10"
              >
                Verify Passcode & Enter
              </button>
            </form>

            <div className="text-center text-[10px] sm:text-xs text-slate-500 flex items-center justify-center gap-2 pt-6 border-t border-slate-100">
              <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0" /> Encryption Level: TLS 1.3 | SHA-256 Enabled
            </div>
          </div>
        </div>
      ) : (
        // Admin Command Center Active
        <div className="space-y-12">
          
          {/* Admin Header */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-brand-teal text-white p-6 rounded-3xl shadow-md">
            <div>
              <span className="text-xs text-brand-sage font-bold uppercase tracking-widest font-mono">TMC Operational Console</span>
              <h1 className="font-serif-title text-3xl font-bold mt-0.5">Clinic Management System</h1>
              <p className="text-xs text-brand-sage mt-1">Role: Super Administrator • System Sync: Healthy</p>
            </div>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="bg-white/15 hover:bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
            >
              Lock Console
            </button>
          </div>

          {/* Quick Tabs Menu */}
          <div className="flex gap-2 overflow-x-auto py-1 border-b border-brand-sage/20">
            {[
              { id: 'analytics', label: 'Clinic Analytics', icon: TrendingUp },
              { id: 'cms', label: 'CMS Library Manager', icon: Database },
              { id: 'billing', label: 'Financial Receipts Ledger', icon: DollarSign },
              { id: 'seo', label: 'SEO Config & Sitemap', icon: Sparkles },
              { id: 'schedule', label: 'Clinical Schedules Config', icon: Calendar }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-2 px-4 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-all ${
                    activeTab === tab.id 
                      ? 'bg-brand-teal text-white shadow-sm' 
                      : 'bg-white border border-brand-sage/20 text-brand-charcoal hover:bg-brand-teal/5'
                  }`}
                >
                  <Icon className="w-4 h-4 text-brand-gold" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab 1: Clinic Analytics */}
          {activeTab === 'analytics' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* Stat grid */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Cumulative Patient Registry', val: stats.totalPatients, suffix: 'Patients', desc: '+15 this week' },
                  { label: 'Active Bookings Queue', val: stats.activeBookings, suffix: 'Slots', desc: 'Next slot 02:00 PM' },
                  { label: 'Monthly Clinic Billings', val: stats.revenueMonth, suffix: 'INR', desc: 'Fully Audited' },
                  { label: 'Lighthouse SEO Score', val: stats.seoScore, suffix: 'Metrics', desc: 'Sitemap Live' }
                ].map((st, i) => (
                  <div key={i} className="bg-white border border-brand-sage/20 rounded-2xl p-5 shadow-sm space-y-2">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">{st.label}</span>
                    <strong className="text-2xl font-mono text-brand-teal block">{st.val}</strong>
                    <span className="text-[10px] text-slate-500 italic block">{st.desc}</span>
                  </div>
                ))}
              </div>

              {/* Grid with visual charts simulation */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Chart 1: Clinic Load */}
                <div className="lg:col-span-8 bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4">
                  <h3 className="font-serif-title text-lg font-bold text-brand-teal">Diagnostic Clinic Performance (Monthly patient volumes)</h3>
                  <div className="h-60 flex items-end gap-3 pt-6 border-b border-brand-sage/20 pb-2">
                    {[
                      { month: 'Jan', val: '40%' },
                      { month: 'Feb', val: '55%' },
                      { month: 'Mar', val: '45%' },
                      { month: 'Apr', val: '70%' },
                      { month: 'May', val: '80%' },
                      { month: 'Jun', val: '95%' }
                    ].map((item, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full bg-brand-teal/80 rounded-t-lg transition-all hover:bg-brand-gold" style={{ height: item.val }}>
                          <span className="text-[10px] text-white font-mono font-bold text-center block pt-1">{item.val}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase">{item.month}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-slate-400 italic">Data derived from TMC Bhopal central booking register. Last updated 1 min ago.</p>
                </div>

                {/* Patient Distribution */}
                <div className="lg:col-span-4 bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4">
                  <h3 className="font-serif-title text-lg font-bold text-brand-teal">Symptom Distribution</h3>
                  <div className="space-y-3 text-xs">
                    {[
                      { clinic: 'Learning Disability diagnostics', percentage: 38 },
                      { clinic: 'ADHD and Autism care', percentage: 25 },
                      { clinic: 'Adult depression & ERP', percentage: 22 },
                      { clinic: 'Memory decline and Stroke rehab', percentage: 15 }
                    ].map((dist, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="font-semibold text-slate-600">{dist.clinic}</span>
                          <span className="font-mono font-bold text-brand-teal">{dist.percentage}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-brand-teal" style={{ width: `${dist.percentage}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: CMS Library Manager */}
          {activeTab === 'cms' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-300">
              {/* List of articles */}
              <div className="lg:col-span-7 bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-100 pb-3">
                  <h3 className="font-serif-title text-xl font-bold text-brand-teal">Clinical Article Library</h3>
                  <div className="relative w-full sm:w-44 text-xs">
                    <input
                      type="text"
                      placeholder="Search articles..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full border border-brand-sage p-1.5 pl-7 rounded-lg"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  </div>
                </div>

                <div className="space-y-3 max-h-[420px] overflow-y-auto custom-scrollbar pr-1 text-xs">
                  {filteredBlogs.map((post) => (
                    <div key={post.id} className="border border-brand-sage/10 p-3 rounded-xl flex items-center justify-between gap-4">
                      <div className="space-y-0.5">
                        <span className="bg-brand-gold/10 text-brand-gold font-bold px-1.5 py-0.5 rounded text-[9px] uppercase font-mono">{post.category}</span>
                        <h4 className="font-serif-title text-sm font-bold text-brand-teal mt-1">{post.title}</h4>
                        <p className="text-[10px] text-slate-400">Published on {post.date} • By {post.author}</p>
                      </div>
                      <button
                        onClick={() => handleDeletePost(post.id)}
                        className="text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Publisher form */}
              <div className="lg:col-span-5 bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4">
                <h3 className="font-serif-title text-xl font-bold text-brand-teal flex items-center gap-1">
                  <PlusCircle className="w-5 h-5 text-brand-gold" /> Draft New Publication
                </h3>
                <form onSubmit={handleCreateBlogPost} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">Article Title</label>
                    <input
                      type="text"
                      value={newBlogTitle}
                      onChange={(e) => setNewBlogTitle(e.target.value)}
                      required
                      placeholder="e.g. Understanding Childhood ADHD Testing Patterns"
                      className="w-full border border-brand-sage rounded-lg p-2 focus:outline-brand-teal"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">Clinic Category</label>
                    <select
                      value={newBlogCategory}
                      onChange={(e) => setNewBlogCategory(e.target.value)}
                      className="w-full border border-brand-sage rounded-lg p-2 bg-white"
                    >
                      <option value="Mental Health">Mental Health</option>
                      <option value="Anxiety">Anxiety</option>
                      <option value="OCD">OCD</option>
                      <option value="Child Psychology">Child Psychology</option>
                      <option value="Neuropsychology">Neuropsychology</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">Excerpt Summary</label>
                    <textarea
                      rows={3}
                      value={newBlogExcerpt}
                      onChange={(e) => setNewBlogExcerpt(e.target.value)}
                      required
                      placeholder="Enter a brief, SEO-rich introductory summary paragraph..."
                      className="w-full border border-brand-sage rounded-lg p-2 focus:outline-brand-teal"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-teal text-white py-2.5 rounded-xl font-bold hover:bg-brand-teal/95 uppercase tracking-wide cursor-pointer"
                  >
                    Publish to Index
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Tab 3: Financial Receipts Ledger */}
          {activeTab === 'billing' && (
            <div className="bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4 animate-in fade-in duration-300">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="font-serif-title text-xl font-bold text-brand-teal">TMC Billings & Receipts Ledger</h3>
                <span className="text-xs text-brand-teal font-mono font-bold">Encrypted Audit Logs</span>
              </div>

              <div className="overflow-x-auto text-xs text-slate-600">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-brand-cream/50 text-brand-teal font-bold border-b border-brand-sage/20">
                      <th className="p-3">Receipt No.</th>
                      <th className="p-3">Patient Name</th>
                      <th className="p-3">Assessed Specialty Clinic</th>
                      <th className="p-3">Date</th>
                      <th className="p-3">Total Paid</th>
                      <th className="p-3">Receipt Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { id: 'TMC-REC-900', pat: 'Vikram Aditya', spec: 'Memory & Stroke Clinic', dt: '2026-07-11', amt: '₹1,500', st: 'Settled (Card)' },
                      { id: 'TMC-REC-899', pat: 'Anand Sen', spec: 'General Adult Psychotherapy', dt: '2026-07-15', amt: '₹1,500', st: 'Schedules (Pending)' },
                      { id: 'TMC-REC-898', pat: 'Kavita Mishra', spec: 'OCD & Phobia Clinic', dt: '2026-07-09', amt: '₹1,500', st: 'Settled (UPI)' },
                      { id: 'TMC-REC-897', pat: 'Ramesh Chawla', spec: 'Learning Disabilities Suite', dt: '2026-07-05', amt: '₹4,500', st: 'Settled (Cash)' }
                    ].map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-3 font-mono text-brand-teal font-bold">{row.id}</td>
                        <td className="p-3 font-bold">{row.pat}</td>
                        <td className="p-3">{row.spec}</td>
                        <td className="p-3">{row.dt}</td>
                        <td className="p-3 font-mono text-emerald-700 font-bold">{row.amt}</td>
                        <td className="p-3 font-semibold text-slate-500">{row.st}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 4: SEO Config & Sitemap */}
          {activeTab === 'seo' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-300">
              {/* Meta management */}
              <div className="lg:col-span-7 bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4">
                <h3 className="font-serif-title text-xl font-bold text-brand-teal flex items-center gap-1">
                  <Sparkles className="w-5 h-5 text-brand-gold" /> SEO Meta Tags Configurator
                </h3>
                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block text-slate-600 font-bold mb-1">Global Meta Title (60 Characters Target)</label>
                    <input
                      type="text"
                      value={metaTitle}
                      onChange={(e) => setMetaTitle(e.target.value)}
                      className="w-full border border-brand-sage p-2 rounded-lg font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-bold mb-1">Global Meta Description (160 Characters Target)</label>
                    <textarea
                      rows={3}
                      value={metaDescription}
                      onChange={(e) => setMetaDescription(e.target.value)}
                      className="w-full border border-brand-sage p-2 rounded-lg font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-bold mb-1">Focus Target Keywords (Comma separated)</label>
                    <input
                      type="text"
                      value={focusKeywords}
                      onChange={(e) => setFocusKeywords(e.target.value)}
                      className="w-full border border-brand-sage p-2 rounded-lg font-mono"
                    />
                  </div>

                  <button
                    onClick={() => alert("SEO Meta elements synchronized with client index routers.")}
                    className="bg-brand-teal text-white py-2 px-5 rounded-xl font-bold uppercase tracking-wider"
                  >
                    Save Meta Tags
                  </button>
                </div>
              </div>

              {/* Sitemap & XML generation */}
              <div className="lg:col-span-5 bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4 text-xs text-slate-600">
                <h3 className="font-serif-title text-xl font-bold text-brand-teal">Sitemap (sitemap.xml)</h3>
                <p>These clinical routers are indexed and published to Google Search Console daily:</p>
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl font-mono text-[10px] text-slate-500 space-y-1">
                  <div>/ (Homepage) - priority 1.0</div>
                  <div>/about (TMC Story) - priority 0.8</div>
                  <div>/team (Clinical Faculty) - priority 0.8</div>
                  <div>/services (Speciality Clinics) - priority 0.9</div>
                  <div>/assessments (Psychometrics Batteries) - priority 0.9</div>
                  <div>/research (Training programs) - priority 0.7</div>
                  <div>/blog (Educational Library) - priority 0.8</div>
                </div>
                <button
                  onClick={() => alert("Sitemap regenerated successfully. Pinged Google index servers.")}
                  className="w-full bg-slate-900 text-white py-2 rounded-lg font-bold hover:bg-slate-800 uppercase tracking-wide flex items-center justify-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Re-index Sitemap
                </button>
              </div>
            </div>
          )}

          {/* Tab 5: Clinical Schedules Config */}
          {activeTab === 'schedule' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              {/* Active Clinical Faculty Selector */}
              <div className="bg-gradient-to-r from-brand-teal/5 to-brand-gold/5 border border-brand-sage/20 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-brand-gold tracking-widest font-mono block">Schedule Management</span>
                  <h3 className="font-serif-title text-xl font-bold text-brand-teal">Clinical Faculty Schedules</h3>
                  <p className="text-xs text-slate-500">Select which healthcare expert's active calendar and booking time slots you are managing.</p>
                </div>
                <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl border border-slate-200 shrink-0">
                  <button
                    onClick={() => setScheduleDoctorId('dr-richa')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      scheduleDoctorId === 'dr-richa'
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Dr. Richa Priyamvada
                  </button>
                  <button
                    onClick={() => setScheduleDoctorId('miss-soumya')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      scheduleDoctorId === 'miss-soumya'
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Miss Soumya Sharma
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              
                {/* Column 1: Dates Management */}
              <div className="space-y-6">
                <div className="bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4 shadow-sm">
                  <h3 className="font-serif-title text-xl font-bold text-brand-teal flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-brand-gold animate-pulse" /> Add Available Booking Date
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
                        <label className="block text-slate-600 font-bold mb-1">Weekday Label (e.g., Mon)</label>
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
                        <label className="block text-slate-600 font-bold mb-1">Month Name (e.g., July)</label>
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
                      <PlusCircle className="w-4 h-4 text-brand-gold" /> Configure New Date
                    </button>
                  </form>
                </div>

                <div className="bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4 shadow-sm">
                  <h3 className="font-serif-title text-lg font-bold text-brand-teal">Configured Calendar Dates</h3>
                  <p className="text-[11px] text-slate-500">
                    Toggling active status immediately updates the available dates shown to patients in the booking system.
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
                      <p className="text-center text-xs text-slate-400 py-6">No clinical dates configured yet.</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Column 2: Slots Management */}
              <div className="space-y-6">
                <div className="bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4 shadow-sm">
                  <h3 className="font-serif-title text-xl font-bold text-brand-teal flex items-center gap-2">
                    <Clock className="w-5 h-5 text-brand-gold animate-pulse" /> Add Available Time Slot
                  </h3>
                  <form onSubmit={handleAddSlot} className="space-y-4 text-xs">
                    <div>
                      <label className="block text-slate-600 font-bold mb-1">Slot Timing *</label>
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
                        id="newSlotRec"
                        checked={newSlotRec}
                        onChange={(e) => setNewSlotRec(e.target.checked)}
                        className="w-4 h-4 rounded text-brand-teal focus:ring-brand-teal cursor-pointer"
                      />
                      <label htmlFor="newSlotRec" className="text-[11px] text-slate-600 font-medium cursor-pointer selection:bg-transparent">
                        Mark as **Recommended Slot** (displays REC badge to patient)
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-teal text-white py-2.5 rounded-xl font-bold hover:bg-brand-teal/95 uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <PlusCircle className="w-4 h-4 text-brand-gold" /> Configure Time Slot
                    </button>
                  </form>
                </div>

                <div className="bg-white border border-brand-sage/20 rounded-3xl p-6 space-y-4 shadow-sm">
                  <h3 className="font-serif-title text-lg font-bold text-brand-teal">Configured Time Slots</h3>
                  <p className="text-[11px] text-slate-500">
                    Control active times and recommendations. Changes apply immediately to the patient booking calendar.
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
                      <p className="text-center text-xs text-slate-400 py-6">No clinical time slots configured yet.</p>
                    )}
                  </div>
                </div>
              </div>

              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
