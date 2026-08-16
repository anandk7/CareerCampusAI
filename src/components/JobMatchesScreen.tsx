import React, { useState } from 'react';
import { JobMatch, UserProfile, NavTab } from '../types';

interface JobMatchesScreenProps {
  jobs: JobMatch[];
  profile: UserProfile;
  selectedJob: JobMatch;
  setSelectedJob: (job: JobMatch) => void;
  onPrepareForJob: (job: JobMatch) => void;
  onToggleSaveJob: (jobId: string) => void;
  onRefreshMatches: () => void;
  isLoadingMatches: boolean;
}

export const JobMatchesScreen: React.FC<JobMatchesScreenProps> = ({
  jobs,
  profile,
  selectedJob,
  setSelectedJob,
  onPrepareForJob,
  onToggleSaveJob,
  onRefreshMatches,
  isLoadingMatches,
}) => {
  const [roleFilter, setRoleFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [experienceFilter, setExperienceFilter] = useState('All');
  const [workTypeFilter, setWorkTypeFilter] = useState('All');
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [feedbackGiven, setFeedbackGiven] = useState<'up' | 'down' | null>(null);

  // Filter jobs
  const filteredJobs = jobs.filter((job) => {
    if (roleFilter !== 'All' && !job.title.toLowerCase().includes(roleFilter.toLowerCase())) return false;
    if (locationFilter !== 'All' && !job.location.toLowerCase().includes(locationFilter.toLowerCase())) return false;
    if (workTypeFilter !== 'All' && job.workType !== workTypeFilter) return false;
    return true;
  });

  const activeJob = selectedJob || filteredJobs[0] || jobs[0];

  return (
    <div className="h-full flex flex-col">
      {/* Header & Filter Bar */}
      <div className="px-4 sm:px-6 md:px-10 py-5 shrink-0 bg-white/5 backdrop-blur-3xl border-b border-white/10 z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
              Openings matched to your profile
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Target role: <span className="text-cyan-400 font-bold">{profile.targetRole}</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onRefreshMatches}
              disabled={isLoadingMatches}
              className="px-5 py-2.5 bg-cyan-500 text-slate-900 rounded-full text-xs font-bold hover:bg-cyan-400 transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <span className={`material-symbols-outlined text-[18px] ${isLoadingMatches ? 'animate-spin' : ''}`}>
                auto_awesome
              </span>
              <span>{isLoadingMatches ? 'Analyzing Fit...' : 'Refresh Matches'}</span>
            </button>
          </div>
        </div>

        {/* Filter Dropdowns */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="pl-4 pr-8 py-2 bg-white/5 border border-white/10 rounded-full text-xs text-slate-100 focus:border-cyan-400/50 outline-none cursor-pointer backdrop-blur-md"
          >
            <option value="All" className="bg-slate-900">Role: All Roles</option>
            <option value="Data Analyst" className="bg-slate-900">Role: Data Analyst</option>
            <option value="Data Scientist" className="bg-slate-900">Role: Data Scientist</option>
            <option value="Business Intelligence" className="bg-slate-900">Role: Business Intelligence</option>
          </select>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="pl-4 pr-8 py-2 bg-white/5 border border-white/10 rounded-full text-xs text-slate-100 focus:border-cyan-400/50 outline-none cursor-pointer backdrop-blur-md"
          >
            <option value="All" className="bg-slate-900">Location: All Locations</option>
            <option value="San Francisco" className="bg-slate-900">Location: San Francisco</option>
            <option value="New York" className="bg-slate-900">Location: New York</option>
            <option value="Remote" className="bg-slate-900">Location: Remote</option>
          </select>

          <select
            value={workTypeFilter}
            onChange={(e) => setWorkTypeFilter(e.target.value)}
            className="pl-4 pr-8 py-2 bg-white/5 border border-white/10 rounded-full text-xs text-slate-100 focus:border-cyan-400/50 outline-none cursor-pointer backdrop-blur-md"
          >
            <option value="All" className="bg-slate-900">Type: All Models</option>
            <option value="Hybrid" className="bg-slate-900">Type: Hybrid</option>
            <option value="Remote" className="bg-slate-900">Type: Remote</option>
            <option value="On-site" className="bg-slate-900">Type: On-site</option>
          </select>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
        {/* Job List Column */}
        <div className="w-full md:w-[45%] lg:w-[40%] xl:w-[35%] overflow-y-auto border-r border-white/10 p-4 sm:p-5 space-y-4 shrink-0">
          {filteredJobs.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <span className="material-symbols-outlined text-4xl mb-2 text-slate-500">work_off</span>
              <p className="text-sm font-medium">No job matches found for current filters.</p>
              <button
                onClick={() => {
                  setRoleFilter('All');
                  setLocationFilter('All');
                  setWorkTypeFilter('All');
                }}
                className="mt-3 text-xs text-cyan-400 underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredJobs.map((job) => {
              const isSelected = activeJob?.id === job.id;
              return (
                <div
                  key={job.id}
                  onClick={() => {
                    setSelectedJob(job);
                    setShowFullDesc(false);
                  }}
                  className={`bg-white/5 backdrop-blur-2xl rounded-3xl p-5 cursor-pointer relative shadow-xl transition-all ${
                    isSelected
                      ? 'border-2 border-cyan-400 bg-white/10 shadow-cyan-500/10'
                      : 'border border-white/10 hover:border-white/20 opacity-90 hover:opacity-100'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-100">{job.title}</h3>
                      <p className="text-xs text-cyan-400 font-semibold mt-0.5">{job.company}</p>
                    </div>
                    <span className="bg-cyan-400/10 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold border border-cyan-400/20 shrink-0">
                      {job.matchScore}% Match
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3 mt-2">
                    <span className="flex items-center gap-1 text-slate-300 text-[11px] bg-white/10 px-2.5 py-1 rounded-full border border-white/10">
                      <span className="material-symbols-outlined text-[13px] text-slate-400">location_on</span>
                      <span>{job.location}</span>
                    </span>
                    <span className="flex items-center gap-1 text-slate-300 text-[11px] bg-white/10 px-2.5 py-1 rounded-full border border-white/10">
                      <span className="material-symbols-outlined text-[13px] text-slate-400">work</span>
                      <span>{job.workType}</span>
                    </span>
                  </div>

                  {/* AI Match Reasons */}
                  <div className="border-t border-white/10 pt-3 mt-2">
                    <p className="text-[11px] text-slate-200 font-bold mb-1.5 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[13px] text-cyan-400">
                        auto_awesome
                      </span>
                      <span>AI Match Reasons</span>
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {job.matchReasons?.map((reason, idx) => (
                        <span
                          key={idx}
                          className="bg-cyan-400/10 text-cyan-300 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border border-cyan-400/20"
                        >
                          {reason}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-3 text-[11px] text-slate-400">
                    <span>Source: {job.source} • {job.postedAgo}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSaveJob(job.id);
                      }}
                      className="hover:text-cyan-400 p-1 transition-colors cursor-pointer"
                      title={job.isSaved ? 'Remove Bookmark' : 'Save Job'}
                    >
                      <span className={`material-symbols-outlined text-[16px] ${job.isSaved ? 'fill-icon text-cyan-400' : ''}`}>
                        bookmark
                      </span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Detail Panel */}
        {activeJob && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 relative pb-28">
            <div className="max-w-3xl mx-auto">
              {/* Header */}
              <div className="mb-6 border-b border-white/10 pb-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {activeJob.companyLogo ? (
                      <img
                        src={activeJob.companyLogo}
                        alt={activeJob.company}
                        className="w-12 h-12 rounded-2xl border border-white/10 object-cover bg-white shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-2xl border border-white/10 bg-white/10 flex items-center justify-center shrink-0 font-bold text-cyan-400">
                        {activeJob.company.substring(0, 2)}
                      </div>
                    )}
                    <div>
                      <h1 className="text-xl sm:text-2xl font-bold text-slate-100">{activeJob.title}</h1>
                      <p className="text-sm font-semibold text-cyan-400 mt-0.5">{activeJob.company}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => onToggleSaveJob(activeJob.id)}
                    className="p-2.5 text-slate-200 hover:text-cyan-300 border border-white/10 rounded-full hover:bg-white/10 transition-all flex items-center gap-1.5 text-xs backdrop-blur-md cursor-pointer"
                  >
                    <span className={`material-symbols-outlined text-[18px] ${activeJob.isSaved ? 'fill-icon text-cyan-400' : ''}`}>
                      bookmark
                    </span>
                    <span>{activeJob.isSaved ? 'Saved' : 'Bookmark'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-slate-300">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">location_on</span>
                    <span>{activeJob.location} ({activeJob.workType})</span>
                  </span>
                  {activeJob.salaryRange && (
                    <span className="flex items-center gap-1 text-cyan-400 font-semibold">
                      <span className="material-symbols-outlined text-[16px]">payments</span>
                      <span>{activeJob.salaryRange}</span>
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-slate-400">
                    <span>Source: {activeJob.source}</span>
                  </span>
                </div>
              </div>

              {/* AI Fit Analysis Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                {/* Why this may fit */}
                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-400"></div>
                  <h3 className="text-sm font-bold text-slate-100 mb-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-cyan-400 text-[18px]">
                      check_circle
                    </span>
                    <span>Why this may fit</span>
                  </h3>
                  <ul className="space-y-2.5 text-xs text-slate-300">
                    {activeJob.whyFit?.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 leading-relaxed">
                        <span className="material-symbols-outlined text-[16px] text-cyan-400 shrink-0 mt-0.5">
                          done
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* What to strengthen */}
                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-purple-400"></div>
                  <h3 className="text-sm font-bold text-slate-100 mb-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-purple-400 text-[18px]">
                      trending_up
                    </span>
                    <span>What to strengthen</span>
                  </h3>
                  <ul className="space-y-2.5 text-xs text-slate-300">
                    {activeJob.whatToStrengthen?.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 leading-relaxed">
                        <span className="material-symbols-outlined text-[16px] text-purple-400 shrink-0 mt-0.5">
                          arrow_right
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Job Description Snippet */}
              <div className="mb-6">
                <h3 className="text-sm font-bold text-slate-100 mb-2">Job Description</h3>
                <div className="bg-white/5 backdrop-blur-2xl p-6 rounded-3xl border border-white/10 text-xs text-slate-300 leading-relaxed shadow-xl">
                  <p className="whitespace-pre-line">
                    {showFullDesc ? activeJob.fullDescription || activeJob.snippet : activeJob.snippet}
                  </p>
                  <button
                    onClick={() => setShowFullDesc(!showFullDesc)}
                    className="text-cyan-400 font-semibold mt-3 inline-block hover:underline cursor-pointer"
                  >
                    {showFullDesc ? 'Show less' : 'Read full description'}
                  </button>
                </div>
              </div>

              {/* Bottom Sticky Action Bar */}
              <div className="fixed bottom-0 right-0 w-full md:w-[55%] lg:w-[60%] xl:w-[65%] bg-[#0a0f1d]/90 backdrop-blur-3xl border-t border-white/10 p-4 px-6 flex justify-between items-center z-20 shadow-2xl">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span>Helpful?</span>
                  <button
                    onClick={() => setFeedbackGiven('up')}
                    className={`hover:text-cyan-400 transition-colors p-1 cursor-pointer ${feedbackGiven === 'up' ? 'text-cyan-400' : ''}`}
                  >
                    <span className="material-symbols-outlined text-[18px]">thumb_up</span>
                  </button>
                  <button
                    onClick={() => setFeedbackGiven('down')}
                    className={`hover:text-rose-400 transition-colors p-1 cursor-pointer ${feedbackGiven === 'down' ? 'text-rose-400' : ''}`}
                  >
                    <span className="material-symbols-outlined text-[18px]">thumb_down</span>
                  </button>
                </div>

                <button
                  onClick={() => onPrepareForJob(activeJob)}
                  className="px-6 py-3 bg-cyan-500 text-slate-900 rounded-full text-xs font-bold hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2 cursor-pointer hover:scale-105"
                >
                  <span>Prepare for this job</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
