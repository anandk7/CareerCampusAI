import React, { useState } from 'react';
import { UserProfile, ResumeAnalysis } from '../types';

interface ResumeReviewScreenProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export const ResumeReviewScreen: React.FC<ResumeReviewScreenProps> = ({ profile, setProfile }) => {
  const [resumeText, setResumeText] = useState(profile.resumeText || '');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>({
    atsScore: 82,
    strengths: [
      'Clear, clean structure and standard section headings.',
      'Strong technical skill set matching target role (SQL, Python, Pandas, Tableau).',
      'Demonstrates project work analyzing large datasets (50k+ records).',
    ],
    weaknesses: [
      'Some bullet points lack measurable outcome metrics (e.g., percentage runtime speedup or user growth).',
      'Missing explicit industry ATS keywords like A/B Testing and Stakeholder Presentation.',
    ],
    quantifiedImpactSuggestions: [
      "Change 'Analyzed sales dataset' to 'Analyzed 50,000+ sales transactions in Python, uncovering a 14% revenue leak.'",
      "Change 'Built reporting dashboard' to 'Developed automated Tableau dashboard used by 12 team members daily.'",
    ],
    missingKeywords: ['A/B Testing', 'Data Pipeline', 'Cross-functional Collaboration', 'Stakeholder Presentation'],
    improvedBullets: [
      'Optimized SQL query performance by 35% across 10GB PostgreSQL database using indexed views.',
      'Collaborated with product managers to define KPI tracking metrics for new feature release.',
    ],
  });

  const handleAnalyze = async () => {
    if (!resumeText.trim()) return;
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/ai/analyze-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          targetRole: profile.targetRole,
        }),
      });
      const data = await res.json();
      if (data.atsScore !== undefined) {
        setAnalysis(data);
        // Sync back to profile
        setProfile((prev) => ({ ...prev, resumeText }));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 py-6 md:py-8 w-full">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2">
          <span className="material-symbols-outlined text-[18px]">description</span>
          <span>ATS Resume Optimization</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight">
          AI Resume Reviewer
        </h2>
        <p className="text-sm text-slate-300 mt-1">
          Target Role: <span className="text-cyan-400 font-bold">{profile.targetRole}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Resume Input */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-xl">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-bold text-slate-100">Resume Content</h3>
              <span className="text-xs text-slate-400">
                {profile.resumeFileName || 'Paste or edit text'}
              </span>
            </div>

            <textarea
              rows={16}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your resume plain text here to analyze..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs text-slate-100 font-mono leading-relaxed focus:border-cyan-400/50 outline-none placeholder:text-slate-500 backdrop-blur-md"
            />

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !resumeText.trim()}
              className="mt-4 w-full bg-cyan-500 text-slate-900 py-3.5 rounded-full text-xs font-bold hover:bg-cyan-400 transition-all flex justify-center items-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20 disabled:opacity-50 hover:scale-102"
            >
              <span className={`material-symbols-outlined text-[18px] ${isAnalyzing ? 'animate-spin' : ''}`}>
                auto_awesome
              </span>
              <span>{isAnalyzing ? 'Analyzing with Gemini AI...' : 'Analyze Resume with AI'}</span>
            </button>
          </div>
        </div>

        {/* Right Column: AI Feedback & Scores */}
        <div className="lg:col-span-7 space-y-6">
          {analysis && (
            <>
              {/* ATS Score Card */}
              <div className="bg-white/5 backdrop-blur-2xl border border-cyan-400/30 rounded-3xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-400"></div>
                <div>
                  <h3 className="text-base font-bold text-slate-100 mb-1">Estimated ATS Match Score</h3>
                  <p className="text-xs text-slate-300">
                    Calculated for target position: <strong className="text-cyan-300">{profile.targetRole}</strong>
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <div className="relative w-20 h-20 rounded-full bg-cyan-400/10 border-4 border-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                    <span className="text-2xl font-extrabold text-cyan-400">{analysis.atsScore}</span>
                  </div>
                  <div className="text-xs text-slate-300">
                    <span className="text-cyan-300 font-bold block text-sm">
                      {analysis.atsScore >= 80 ? 'Strong Match' : 'Moderate Match'}
                    </span>
                    <span className="text-slate-400">Ready for submission</span>
                  </div>
                </div>
              </div>

              {/* Strengths & Weaknesses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 shadow-xl">
                  <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    <span>Strengths</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {analysis.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-cyan-400 font-bold">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 shadow-xl">
                  <h4 className="text-xs font-bold text-rose-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px]">warning</span>
                    <span>Areas to Improve</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {analysis.weaknesses.map((w, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-rose-400 font-bold">•</span>
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Missing ATS Keywords */}
              <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 shadow-xl">
                <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">label</span>
                  <span>Missing High-Impact ATS Keywords</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.missingKeywords.map((kw, i) => (
                    <span
                      key={i}
                      className="bg-cyan-400/10 text-cyan-300 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-cyan-400/20"
                    >
                      + {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quantified Bullet Rewrites */}
              <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 shadow-xl">
                <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-cyan-400 text-[16px]">auto_awesome</span>
                  <span>Suggested Quantified Bullet Rewrites</span>
                </h4>
                <div className="space-y-3">
                  {analysis.quantifiedImpactSuggestions.map((sug, i) => (
                    <div key={i} className="bg-white/5 p-4 rounded-2xl border border-white/10 text-xs text-slate-300 leading-relaxed">
                      <span className="material-symbols-outlined text-cyan-400 text-[14px] mr-1.5 align-middle">
                        format_quote
                      </span>
                      <span>{sug}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
