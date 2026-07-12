import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, User, ShieldCheck } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      parts: [{
        text: "Greetings. I am your compassionate AI Companion for *The Mind Cushion*. How can I support your psychological or neuropsychological wellness journey today? I can help with:\n\n1. Finding the right clinical service or assessment.\n2. Answering general questions about therapy & mental health.\n3. Matching you with our specialists."
      }]
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Doctor recommendation tool state
  const [showMatchForm, setShowMatchForm] = useState(false);
  const [matchSymptoms, setMatchSymptoms] = useState('');
  const [matchAge, setMatchAge] = useState('Adult');
  const [matchResult, setMatchResult] = useState<any>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, showMatchForm, matchResult]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', parts: [{ text: userMessage }] }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          history: messages.slice(-10) // Limit context window for token speed
        })
      });

      const data = await response.json();
      if (response.ok && data.text) {
        setMessages(prev => [...prev, { role: 'model', parts: [{ text: data.text }] }]);
      } else {
        setMessages(prev => [...prev, { role: 'model', parts: [{ text: "I apologize, but I encountered a communication delay. Please rest assured we care about your wellness. You can reach TMC directly at +91 74892 93243 or +91 94073 66228." }] }]);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: "Connection error. Please check your connectivity, or reach us directly on WhatsApp." }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMatchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!matchSymptoms.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/appointment-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: matchSymptoms,
          ageGroup: matchAge
        })
      });

      const data = await response.json();
      if (response.ok && data.matchedClinician) {
        setMatchResult(data);
      } else {
        setMatchResult({
          matchedClinician: "Clinical Psychology Intake",
          rationale: "Based on your description, a comprehensive initial psychological evaluation with our intake specialist is recommended.",
          suggestedTreatmentApproach: "Diagnostic assessment and treatment planning",
          preAssessmentTips: ["Bring a summary of your symptoms.", "Note any questions you have."]
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          id="open-ai-chat"
          onClick={() => setIsOpen(true)}
          className="bg-brand-teal text-white p-4 rounded-full shadow-2xl hover:bg-brand-teal/90 transition-all duration-300 flex items-center gap-2 group animate-bounce"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 text-sm font-medium whitespace-nowrap">
            Consult AI Guide
          </span>
          <span className="absolute top-0 right-0 w-3 h-3 bg-brand-gold rounded-full border-2 border-white"></span>
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="w-96 h-[550px] bg-brand-cream border border-brand-sage rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-300">
          {/* Header */}
          <div className="bg-brand-teal text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-brand-cream/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-brand-gold" />
              </div>
              <div>
                <h3 className="font-semibold text-sm tracking-wide">TMC Clinical AI Guide</h3>
                <span className="text-xs text-brand-sage flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-brand-gold" /> Evidence-Based Helper
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-50/50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 max-w-[85%] ${
                  msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'user' ? 'bg-brand-sage text-brand-teal' : 'bg-brand-teal text-white'
                }`}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-brand-teal text-white rounded-tr-none'
                    : 'bg-white border border-brand-sage/50 text-brand-charcoal rounded-tl-none shadow-sm'
                }`}>
                  {msg.parts[0].text.split('\n').map((line, key) => (
                    <p key={key} className={line ? "mb-1" : "mb-2"}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Recommendations Form */}
            {showMatchForm && (
              <div className="bg-white p-4 border border-brand-sage rounded-2xl shadow-md space-y-3 animate-in fade-in duration-200">
                <div className="flex items-center gap-1 text-xs font-semibold text-brand-teal">
                  <Sparkles className="w-4 h-4 text-brand-gold" />
                  <h4>Find Your Clinician Match</h4>
                </div>
                {!matchResult ? (
                  <form onSubmit={handleMatchSubmit} className="space-y-3 text-xs">
                    <div>
                      <label className="block font-medium text-brand-charcoal mb-1">Briefly describe what you are seeking support with:</label>
                      <textarea
                        value={matchSymptoms}
                        onChange={(e) => setMatchSymptoms(e.target.value)}
                        placeholder="e.g. attention difficulties in class, stroke rehab, general anxiety, ocd ERP therapy..."
                        rows={3}
                        required
                        className="w-full border border-brand-sage rounded-lg p-2 bg-brand-cream/40 focus:outline-brand-teal"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-brand-charcoal mb-1">Patient Age Group:</label>
                      <select
                        value={matchAge}
                        onChange={(e) => setMatchAge(e.target.value)}
                        className="w-full border border-brand-sage rounded-lg p-2 bg-brand-cream/40"
                      >
                        <option value="Child (2-12)">Child (2-12 years)</option>
                        <option value="Adolescent (13-18)">Adolescent (13-18 years)</option>
                        <option value="Adult">Adult (19+ years)</option>
                        <option value="Senior (60+)">Senior (60+ years)</option>
                      </select>
                    </div>
                    <div className="flex gap-2 pt-1">
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex-1 bg-brand-teal text-white py-1.5 rounded-lg font-medium hover:bg-brand-teal/95 disabled:bg-brand-teal/40 transition-colors"
                      >
                        {isLoading ? 'Analyzing...' : 'Find Match'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowMatchForm(false)}
                        className="bg-slate-100 text-brand-charcoal px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-3 text-xs">
                    <div className="border-b border-brand-sage/40 pb-2">
                      <span className="text-[10px] uppercase font-bold text-brand-gold tracking-wider">Top Match:</span>
                      <h4 className="font-serif text-base font-bold text-brand-teal mt-0.5">{matchResult.matchedClinician}</h4>
                    </div>
                    <p className="text-brand-charcoal italic">{matchResult.rationale}</p>
                    <div className="space-y-1 bg-brand-cream/50 p-2 rounded-lg">
                      <strong className="text-brand-teal">Consultation Focus:</strong>
                      <p>{matchResult.suggestedTreatmentApproach}</p>
                    </div>
                    <div>
                      <strong className="text-brand-teal">Pre-Session Checklist:</strong>
                      <ul className="list-disc pl-4 space-y-1 mt-1 text-slate-600">
                        {matchResult.preAssessmentTips?.map((tip: string, index: number) => (
                          <li key={index}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => {
                          setMatchResult(null);
                          setMatchSymptoms('');
                        }}
                        className="flex-1 border border-brand-teal text-brand-teal py-1 rounded-lg hover:bg-brand-teal/5 font-semibold"
                      >
                        Test Another
                      </button>
                      <button
                        onClick={() => {
                          setShowMatchForm(false);
                          setMatchResult(null);
                          setMatchSymptoms('');
                          // Trigger parent book appointment overlay
                          const btn = document.getElementById('sticky-book-btn');
                          if (btn) btn.click();
                        }}
                        className="flex-1 bg-brand-teal text-white py-1 rounded-lg hover:bg-brand-teal/95 font-semibold"
                      >
                        Schedule Slots
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {isLoading && !showMatchForm && (
              <div className="flex gap-2 max-w-[80%] mr-auto items-center animate-pulse">
                <div className="w-7 h-7 rounded-full bg-brand-teal flex items-center justify-center text-white">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-white border border-brand-sage/50 p-3 rounded-2xl rounded-tl-none text-xs text-slate-400">
                  Formulating clinical insights...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Buttons Grid */}
          {!showMatchForm && (
            <div className="p-2 bg-brand-cream/40 border-t border-brand-sage/30 flex gap-2 overflow-x-auto text-[10px] font-semibold tracking-wide shrink-0">
              <button
                onClick={() => setShowMatchForm(true)}
                className="bg-brand-gold/10 hover:bg-brand-gold/20 border border-brand-gold/40 text-brand-gold px-3 py-1.5 rounded-full shrink-0 flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" /> Match with Clinician
              </button>
              <button
                onClick={() => {
                  setInput("What psychological assessments do you perform?");
                  setTimeout(() => handleSend(), 50);
                }}
                className="bg-brand-teal/5 hover:bg-brand-teal/10 border border-brand-teal/20 text-brand-teal px-3 py-1.5 rounded-full shrink-0"
              >
                List Assessments
              </button>
              <button
                onClick={() => {
                  setInput("How do I prepare for a biofeedback session?");
                  setTimeout(() => handleSend(), 50);
                }}
                className="bg-brand-teal/5 hover:bg-brand-teal/10 border border-brand-teal/20 text-brand-teal px-3 py-1.5 rounded-full shrink-0"
              >
                Biofeedback Help
              </button>
            </div>
          )}

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-brand-sage/40 flex gap-2 items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything or request mental health tips..."
              className="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-teal"
            />
            <button
              type="submit"
              className="bg-brand-teal hover:bg-brand-teal/95 text-white p-2 rounded-xl transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
