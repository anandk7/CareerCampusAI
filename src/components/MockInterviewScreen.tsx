import React, { useState } from 'react';
import { UserProfile, MockInterviewMessage } from '../types';

interface MockInterviewScreenProps {
  profile: UserProfile;
}

export const MockInterviewScreen: React.FC<MockInterviewScreenProps> = ({ profile }) => {
  const [companyName, setCompanyName] = useState('Northstar Analytics');
  const [persona, setPersona] = useState('Technical Lead');
  const [messages, setMessages] = useState<MockInterviewMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: `Hello! I'm your Technical Lead interviewer for the ${profile.targetRole} role at ${companyName}. Welcome! To start off, could you briefly introduce yourself and highlight a data project you worked on recently?`,
      timestamp: 'Just now',
    },
  ]);
  const [userInput, setUserInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [latestFeedback, setLatestFeedback] = useState<string | null>(
    'Tip: Structure your response using the STAR method (Situation, Task, Action, Result) to maximize impact.'
  );

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isSending) return;

    const userMsgText = userInput.trim();
    setUserInput('');

    const userMessage: MockInterviewMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: userMsgText,
      timestamp: 'Just now',
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsSending(true);

    try {
      const res = await fetch('/api/ai/mock-interview/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: updatedMessages,
          userMessage: userMsgText,
          targetRole: profile.targetRole,
          company: companyName,
          persona,
        }),
      });

      const data = await res.json();
      if (data.reply) {
        const aiMessage: MockInterviewMessage = {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: data.reply,
          feedback: data.feedback,
          score: data.score,
          timestamp: 'Just now',
        };
        setMessages((prev) => [...prev, aiMessage]);
        if (data.feedback) {
          setLatestFeedback(data.feedback);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 py-6 md:py-8 w-full flex flex-col h-[calc(100vh-5rem)]">
      {/* Header */}
      <div className="mb-4 shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-1">
            <span className="material-symbols-outlined text-[18px]">psychology</span>
            <span>AI Interview Simulator</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-100 tracking-tight">
            Mock Interview Practice
          </h2>
        </div>

        {/* Persona Select */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span>Interviewer Persona:</span>
            <select
              value={persona}
              onChange={(e) => setPersona(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-cyan-300 font-bold outline-none cursor-pointer backdrop-blur-md"
            >
              <option value="Technical Lead" className="bg-slate-900 text-slate-100">Technical Lead</option>
              <option value="HR / Hiring Manager" className="bg-slate-900 text-slate-100">HR / Hiring Manager</option>
              <option value="Product Director" className="bg-slate-900 text-slate-100">Product Director</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
        {/* Main Chat Panel */}
        <div className="lg:col-span-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl flex flex-col min-h-0 shadow-xl overflow-hidden">
          {/* Top Bar inside Chat */}
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-xs shadow-cyan-400"></div>
              <span className="text-xs font-bold text-slate-100">
                Simulating: {profile.targetRole} @ {companyName}
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-semibold">{persona}</span>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m) => {
              const isAi = m.sender === 'ai';
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isAi ? 'items-start' : 'items-end'}`}
                >
                  <div
                    className={`max-w-[85%] p-4 text-xs leading-relaxed ${
                      isAi
                        ? 'bg-white/10 text-slate-100 border border-white/10 rounded-2xl rounded-tl-none backdrop-blur-md shadow-md'
                        : 'bg-cyan-500 text-slate-900 font-semibold rounded-2xl rounded-tr-none shadow-lg shadow-cyan-500/20'
                    }`}
                  >
                    <p className="whitespace-pre-line">{m.text}</p>
                    {m.score !== undefined && (
                      <div className="mt-2 pt-2 border-t border-white/10 text-[10px] text-cyan-300 font-bold flex items-center justify-between">
                        <span>Answer Score: {m.score}/100</span>
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 px-1">{m.timestamp}</span>
                </div>
              );
            })}
            {isSending && (
              <div className="flex items-center gap-2 text-xs text-cyan-300">
                <span className="material-symbols-outlined text-[16px] animate-spin">
                  auto_awesome
                </span>
                <span>Interviewer is crafting response...</span>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-white/10 bg-white/5 flex gap-2">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Type your answer to the interviewer..."
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-2.5 text-xs text-slate-100 focus:border-cyan-400/50 outline-none placeholder:text-slate-500 backdrop-blur-md"
            />
            <button
              type="submit"
              disabled={isSending || !userInput.trim()}
              className="bg-cyan-500 text-slate-900 px-6 py-2.5 rounded-full text-xs font-bold hover:bg-cyan-400 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shadow-lg shadow-cyan-500/20 hover:scale-105"
            >
              <span>Send</span>
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </form>
        </div>

        {/* Right Feedback Panel */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-white/5 backdrop-blur-2xl border border-cyan-400/30 rounded-3xl p-5 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-400"></div>
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
              <span>Real-time AI Feedback</span>
            </h3>
            <p className="text-xs text-slate-200 leading-relaxed bg-white/5 p-4 rounded-2xl border border-white/10">
              {latestFeedback}
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 shadow-xl">
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-widest mb-3">
              STAR Method Checklist
            </h3>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-cyan-400">check</span>
                <span><strong className="text-slate-100">S</strong>ituation - Set context briefly</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-cyan-400">check</span>
                <span><strong className="text-slate-100">T</strong>ask - What was your responsibility?</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-cyan-400">check</span>
                <span><strong className="text-slate-100">A</strong>ction - Specific steps YOU took</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-cyan-400">check</span>
                <span><strong className="text-slate-100">R</strong>esult - Quantified metric outcome</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
