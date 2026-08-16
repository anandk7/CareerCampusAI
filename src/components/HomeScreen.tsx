import React from 'react';
import { NavTab, UserProfile, ReadinessPlan } from '../types';

interface HomeScreenProps {
  onNavigate: (tab: NavTab) => void;
  profile: UserProfile;
  plan: ReadinessPlan;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate, profile, plan }) => {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-6 md:py-8 flex flex-col lg:flex-row gap-6 lg:gap-8">
      {/* Left Column: Core Content */}
      <div className="flex-1 flex flex-col gap-6 md:gap-8">
        {/* Hero Section */}
        <section className="flex flex-col gap-3">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight">
            Get ready for your next opportunity
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Discover suitable jobs, strengthen your resume, and practise with AI guidance.
          </p>
          <div className="mt-2">
            <button
              onClick={() => onNavigate('profile')}
              className="px-6 py-3 bg-cyan-500 text-slate-900 rounded-full font-bold shadow-lg shadow-cyan-500/20 hover:scale-105 hover:bg-cyan-400 transition-all inline-flex items-center gap-2 cursor-pointer text-sm"
            >
              <span>Set my job preferences</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Find suitable openings */}
          <div
            onClick={() => onNavigate('job_matches')}
            className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 flex flex-col gap-4 hover:border-white/20 hover:scale-[1.01] transition-all group cursor-pointer h-full shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center group-hover:bg-cyan-400/20 transition-colors shrink-0">
              <span className="material-symbols-outlined text-cyan-400 text-[24px]">
                search
              </span>
            </div>
            <div className="flex flex-col gap-2 flex-1">
              <h3 className="text-lg font-bold text-slate-100">Find suitable openings</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                AI-curated job matches based on your skills and market trends.
              </p>
            </div>
            <div className="mt-auto pt-4 flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
              <span>AI-generated guidance</span>
            </div>
          </div>

          {/* Card 2: Improve your resume */}
          <div className="bg-white/5 backdrop-blur-2xl border border-cyan-400/30 rounded-3xl p-6 flex flex-col gap-4 hover:border-cyan-400/60 hover:scale-[1.01] transition-all group h-full shadow-xl relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-cyan-400/20 border border-cyan-400/30 flex items-center justify-center group-hover:bg-cyan-400 transition-colors shrink-0">
              <span className="material-symbols-outlined text-cyan-300 group-hover:text-slate-900 transition-colors text-[24px]">
                description
              </span>
            </div>
            <div className="flex flex-col gap-2 flex-1">
              <h3 className="text-lg font-bold text-slate-100">Improve your resume</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Get actionable feedback to optimize your CV for ATS systems.
              </p>
            </div>
            <div className="mt-auto pt-4">
              <button
                onClick={() => onNavigate('resume_review')}
                className="bg-cyan-500 text-slate-900 px-5 py-2.5 rounded-full font-bold hover:bg-cyan-400 transition-all w-full flex justify-center items-center gap-2 cursor-pointer text-xs shadow-lg shadow-cyan-500/20"
              >
                <span>Review & Enhance Resume</span>
                <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
              </button>
            </div>
          </div>

          {/* Card 3: Practise interviews */}
          <div
            onClick={() => onNavigate('mock_interview')}
            className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 flex flex-col gap-4 hover:border-white/20 hover:scale-[1.01] transition-all group cursor-pointer h-full shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-400/10 border border-purple-400/20 flex items-center justify-center group-hover:bg-purple-400/20 transition-colors shrink-0">
              <span className="material-symbols-outlined text-purple-400 text-[24px]">
                psychology
              </span>
            </div>
            <div className="flex flex-col gap-2 flex-1">
              <h3 className="text-lg font-bold text-slate-100">Practise interviews</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Simulate interviews with targeted AI personas and get real-time feedback.
              </p>
            </div>
            <div className="mt-auto pt-4 flex items-center gap-2 text-purple-400 text-xs font-bold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
              <span>AI-generated guidance</span>
            </div>
          </div>
        </section>

        {/* Privacy Info Card */}
        <section className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 flex items-start gap-4 shadow-xl">
          <div className="p-2.5 bg-white/10 rounded-2xl shrink-0">
            <span className="material-symbols-outlined text-cyan-400 text-[24px]">
              shield_person
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="text-base font-bold text-slate-100">You control your data</h4>
            <p className="text-sm text-slate-300">
              Delete your resume and profile anytime from your account settings.
            </p>
          </div>
        </section>
      </div>

      {/* Right Column: Progress & AI Disclosure */}
      <aside className="w-full lg:w-[320px] flex flex-col gap-6 shrink-0">
        {/* Readiness Journey Card */}
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 flex flex-col gap-6 shadow-xl">
          <h3 className="text-lg font-bold text-slate-100 border-b border-white/10 pb-4">
            Your readiness journey
          </h3>
          <div className="flex flex-col gap-0 relative">
            {/* Vertical Line */}
            <div className="absolute left-[11px] top-4 bottom-4 w-px bg-white/15 z-0"></div>

            {/* Step 1: Profile (Completed) */}
            <div
              onClick={() => onNavigate('profile')}
              className="flex items-start gap-4 relative z-10 py-3 cursor-pointer hover:opacity-90"
            >
              <div className="w-6 h-6 rounded-full bg-cyan-400 flex items-center justify-center shrink-0 mt-0.5 shadow-sm shadow-cyan-400">
                <span className="material-symbols-outlined text-[14px] text-slate-950 font-bold">
                  check
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-cyan-400">Profile</span>
                <span className="text-xs text-slate-300">Completed</span>
              </div>
            </div>

            {/* Step 2: Job Matches (Active) */}
            <div
              onClick={() => onNavigate('job_matches')}
              className="flex items-start gap-4 relative z-10 py-3 cursor-pointer hover:opacity-90"
            >
              <div className="w-6 h-6 rounded-full bg-[#030712] border-2 border-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-100">Matches</span>
                <span className="text-xs text-cyan-300 font-semibold">Action required</span>
              </div>
            </div>

            {/* Step 3: Readiness Plan (Pending/Active) */}
            <div
              onClick={() => onNavigate('readiness_plan')}
              className="flex items-start gap-4 relative z-10 py-3 cursor-pointer hover:opacity-90"
            >
              <div className="w-6 h-6 rounded-full bg-[#030712] border-2 border-white/20 flex items-center justify-center shrink-0 mt-0.5"></div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-100">Preparation</span>
                <span className="text-xs text-slate-300">{plan.progressPercentage}% Completed</span>
              </div>
            </div>

            {/* Step 4: Apply */}
            <div
              onClick={() => onNavigate('job_matches')}
              className="flex items-start gap-4 relative z-10 py-3 opacity-60 cursor-pointer hover:opacity-100"
            >
              <div className="w-6 h-6 rounded-full bg-[#030712] border-2 border-white/20 flex items-center justify-center shrink-0 mt-0.5"></div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-100">Apply</span>
                <span className="text-xs text-slate-300">Pending</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Disclosure Note */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-2xl p-4 flex items-start gap-3 border border-white/10">
          <span className="material-symbols-outlined text-slate-400 text-[18px] shrink-0 mt-0.5">
            info
          </span>
          <p className="font-mono text-xs text-slate-400 leading-relaxed">
            CareerCompass AI provides guidance, not hiring predictions. Always verify AI-generated suggestions before applying.
          </p>
        </div>
      </aside>
    </div>
  );
};
