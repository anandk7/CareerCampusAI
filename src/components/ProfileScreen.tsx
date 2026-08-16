import React, { useState } from 'react';
import { UserProfile, NavTab } from '../types';

interface ProfileScreenProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  onNavigate: (tab: NavTab) => void;
  onRefreshMatches: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  profile,
  setProfile,
  onNavigate,
  onRefreshMatches,
}) => {
  const [targetRole, setTargetRole] = useState(profile.targetRole);
  const [experienceLevel, setExperienceLevel] = useState(profile.experienceLevel);
  const [preferredLocation, setPreferredLocation] = useState(profile.preferredLocation);
  const [keySkills, setKeySkills] = useState<string[]>(profile.keySkills || []);
  const [skillInput, setSkillInput] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(profile.consentAccepted);
  const [showError, setShowError] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([
    'Machine Learning',
    'SQL',
    'Tableau',
    'Data Pipelines',
    'A/B Testing',
  ]);
  const [isLoadingSkills, setIsLoadingSkills] = useState(false);
  const [isSavedNotice, setIsSavedNotice] = useState(false);

  const handleAddSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (trimmed && !keySkills.includes(trimmed)) {
      setKeySkills([...keySkills, trimmed]);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setKeySkills(keySkills.filter((s) => s !== skillToRemove));
  };

  const handleFetchAiSkills = async () => {
    if (!targetRole) return;
    setIsLoadingSkills(true);
    try {
      const res = await fetch('/api/ai/suggest-skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetRole, existingSkills: keySkills }),
      });
      const data = await res.json();
      if (data.skills && Array.isArray(data.skills)) {
        setAiSuggestions(data.skills);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoadingSkills(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setProfile((prev) => ({
          ...prev,
          resumeFileName: file.name,
          resumeText: text || `Uploaded file content for ${file.name}`,
        }));
      };
      reader.readAsText(file);
    }
  };

  const handleSaveProfile = (navigateToMatches: boolean = false) => {
    if (!targetRole.trim()) {
      setShowError(true);
      return;
    }
    setShowError(false);

    const updated: UserProfile = {
      ...profile,
      targetRole,
      experienceLevel,
      preferredLocation,
      keySkills,
      consentAccepted,
    };

    setProfile(updated);
    setIsSavedNotice(true);
    setTimeout(() => setIsSavedNotice(false), 3000);

    if (navigateToMatches) {
      onRefreshMatches();
      onNavigate('job_matches');
    }
  };

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-6 md:py-8">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs text-cyan-400 font-bold uppercase tracking-widest mb-2">Step 1 of 2</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight">
          Tell us what you are looking for
        </h2>
        <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
          Help our AI tailor your job matches and career readiness plan by providing your preferences.
        </p>
      </div>

      {isSavedNotice && (
        <div className="mb-6 p-4 bg-cyan-400/10 border border-cyan-400/30 rounded-2xl text-sm text-cyan-300 flex items-center gap-2 shadow-lg backdrop-blur-md">
          <span className="material-symbols-outlined text-[18px]">check_circle</span>
          <span>Career preferences saved successfully!</span>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Main Form Column */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Profile Form Card */}
          <div className="bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 md:p-8 shadow-xl">
            <h3 className="text-xl font-bold mb-6 text-slate-100">Career Preferences</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Target Role */}
              <div className="col-span-2 md:col-span-1">
                <label className="block text-xs font-bold text-slate-200 mb-2 flex justify-between">
                  <span>
                    Target role <span className="text-rose-400">*</span>
                  </span>
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => {
                    setTargetRole(e.target.value);
                    if (e.target.value) setShowError(false);
                  }}
                  onBlur={handleFetchAiSkills}
                  placeholder="e.g. Product Manager or Data Analyst"
                  className={`w-full rounded-2xl px-4 py-3 text-sm bg-white/5 text-slate-100 border focus:outline-none transition-all ${
                    showError
                      ? 'border-rose-400/60 focus:border-rose-400 bg-rose-500/10'
                      : 'border-white/10 focus:border-cyan-400/50'
                  }`}
                />
                {showError && (
                  <p className="text-rose-300 text-xs mt-2 flex items-center gap-1 font-medium">
                    <span className="material-symbols-outlined text-[14px]">error</span>
                    <span>Target role is required</span>
                  </p>
                )}
              </div>

              {/* Experience Level */}
              <div className="col-span-2 md:col-span-1">
                <label className="block text-xs font-bold text-slate-200 mb-2">
                  Experience level
                </label>
                <select
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value)}
                  className="w-full bg-[#0a0f1d] border border-white/10 focus:border-cyan-400/50 rounded-2xl px-4 py-3 text-sm text-slate-100 outline-none transition-all"
                >
                  <option value="Entry Level (0-2 years)">Entry Level (0-2 years)</option>
                  <option value="Mid Level (3-5 years)">Mid Level (3-5 years)</option>
                  <option value="Senior Level (5+ years)">Senior Level (5+ years)</option>
                </select>
              </div>

              {/* Preferred Location */}
              <div className="col-span-2">
                <label className="block text-xs font-bold text-slate-200 mb-2">
                  Preferred location
                </label>
                <input
                  type="text"
                  value={preferredLocation}
                  onChange={(e) => setPreferredLocation(e.target.value)}
                  placeholder="e.g. San Francisco, Remote, Hybrid"
                  className="w-full bg-white/5 border border-white/10 focus:border-cyan-400/50 rounded-2xl px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-all"
                />
              </div>

              {/* Key Skills */}
              <div className="col-span-2">
                <label className="block text-xs font-bold text-slate-200 mb-2">Key skills</label>
                <div className="border border-white/10 rounded-2xl p-3 min-h-[90px] bg-white/5 focus-within:border-cyan-400/50 flex flex-wrap gap-2 items-start transition-all">
                  {keySkills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-white/10 text-slate-100 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-2 border border-white/10"
                    >
                      <span>{skill}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="hover:text-rose-300 transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[14px]">close</span>
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSkill(skillInput);
                      }
                    }}
                    placeholder={keySkills.length === 0 ? 'Type skill and press enter...' : 'Add another...'}
                    className="bg-transparent border-none focus:outline-none p-1 text-xs flex-1 min-w-[150px] text-slate-100 placeholder:text-slate-500"
                  />
                </div>

                {/* AI Suggestions */}
                <div className="mt-3 flex gap-2 flex-wrap items-center">
                  <span className="text-xs text-slate-400 font-medium">AI Suggestions:</span>
                  {aiSuggestions
                    .filter((s) => !keySkills.includes(s))
                    .map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleAddSkill(s)}
                        className="bg-cyan-400/10 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold hover:bg-cyan-400/20 transition-all border border-cyan-400/20 cursor-pointer"
                      >
                        + {s}
                      </button>
                    ))}
                  <button
                    type="button"
                    onClick={handleFetchAiSkills}
                    disabled={isLoadingSkills}
                    className="text-xs text-cyan-400 hover:underline ml-auto flex items-center gap-1 cursor-pointer font-semibold"
                  >
                    <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
                    <span>{isLoadingSkills ? 'Loading...' : 'Refresh Suggestions'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Resume Upload Card */}
          <div className="bg-white/5 backdrop-blur-2xl rounded-3xl border border-cyan-400/30 p-6 md:p-8 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2 text-slate-100">
                  <span>Resume Upload</span>
                  <span className="material-symbols-outlined text-cyan-400 text-lg">
                    auto_awesome
                  </span>
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  Upload your latest resume for AI-powered mock interviews and targeted job matching.
                </p>
              </div>
            </div>

            <div className="border-2 border-dashed border-white/20 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 transition-all cursor-pointer group relative">
              <input
                type="file"
                accept=".pdf,.docx,.txt"
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shadow-md border border-white/10 mb-3 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-cyan-400 text-2xl">
                  upload_file
                </span>
              </div>
              <p className="bg-cyan-500 text-slate-900 px-5 py-2 rounded-full font-bold text-xs hover:bg-cyan-400 transition-all mb-2 pointer-events-none shadow-md shadow-cyan-500/20">
                Upload Resume
              </p>
              <p className="text-xs text-slate-400">
                {profile.resumeFileName ? (
                  <span className="text-cyan-300 font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                    Current: {profile.resumeFileName}
                  </span>
                ) : (
                  'PDF, DOCX, TXT up to 5MB'
                )}
              </p>
            </div>

            {/* Consent Checkbox */}
            <div className="mt-6 flex items-start gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center h-5 mt-0.5">
                <input
                  id="consent"
                  type="checkbox"
                  checked={consentAccepted}
                  onChange={(e) => setConsentAccepted(e.target.checked)}
                  className="w-4 h-4 text-cyan-400 bg-slate-900 border-white/20 rounded focus:ring-cyan-400 cursor-pointer"
                />
              </div>
              <label htmlFor="consent" className="text-xs sm:text-sm text-slate-300 cursor-pointer leading-relaxed">
                I agree to use my information to personalize job matches and preparation guidance.
              </label>
            </div>
          </div>

          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2 pt-6 border-t border-white/10">
            <button
              onClick={() => handleSaveProfile(true)}
              className="w-full sm:w-auto bg-cyan-500 text-slate-900 px-8 py-3 rounded-full font-bold text-sm hover:bg-cyan-400 transition-all cursor-pointer shadow-lg shadow-cyan-500/20 flex justify-center items-center gap-2 hover:scale-105"
            >
              <span>Find matching openings</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
            <button
              onClick={() => handleSaveProfile(false)}
              className="w-full sm:w-auto bg-white/5 text-slate-100 border border-white/10 px-8 py-3 rounded-full font-medium text-sm hover:bg-white/10 transition-all cursor-pointer flex justify-center items-center backdrop-blur-md"
            >
              Save and continue later
            </button>
          </div>
        </div>

        {/* Side Info Panel */}
        <div className="w-full lg:w-[320px] flex flex-col gap-6 shrink-0">
          <div className="bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 sticky top-20 shadow-xl">
            <h4 className="font-bold text-slate-100 mb-4 text-base">How we use your information</h4>
            <ul className="flex flex-col gap-5">
              <li className="flex items-start gap-3">
                <div className="p-2 bg-cyan-400/10 rounded-xl shrink-0 border border-cyan-400/20">
                  <span className="material-symbols-outlined text-cyan-400 text-xl">
                    insights
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-100">Personalize Guidance</p>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    We tailor your readiness plan and mock interviews based on your specific target roles and experience.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-2 bg-purple-400/10 rounded-xl shrink-0 border border-purple-400/20">
                  <span className="material-symbols-outlined text-purple-400 text-xl">
                    fact_check
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-100">Show Job-Match Reasons</p>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Our AI analyzes your skills to explain exactly why you are a strong fit for recommended positions.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-2 bg-emerald-400/10 rounded-xl shrink-0 border border-emerald-400/20">
                  <span className="material-symbols-outlined text-emerald-400 text-xl">
                    security
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-100">Data Control</p>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Your data is secure. You can update your preferences, replace your resume, or delete your information at any time.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
