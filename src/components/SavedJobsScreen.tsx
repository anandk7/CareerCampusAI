import React from 'react';
import { JobMatch, NavTab } from '../types';

interface SavedJobsScreenProps {
  jobs: JobMatch[];
  onPrepareForJob: (job: JobMatch) => void;
  onToggleSaveJob: (jobId: string) => void;
  onNavigate: (tab: NavTab) => void;
}

export const SavedJobsScreen: React.FC<SavedJobsScreenProps> = ({
  jobs,
  onPrepareForJob,
  onToggleSaveJob,
  onNavigate,
}) => {
  const savedJobs = jobs.filter((j) => j.isSaved);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 py-6 md:py-8 w-full">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-1">
            <span className="material-symbols-outlined text-[18px]">bookmark</span>
            <span>Saved Opportunities</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-100 tracking-tight">Saved Jobs</h2>
        </div>
        <button
          onClick={() => onNavigate('job_matches')}
          className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-bold cursor-pointer"
        >
          <span>Explore More Matches</span>
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </div>

      {savedJobs.length === 0 ? (
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-12 text-center text-slate-300 shadow-xl">
          <span className="material-symbols-outlined text-4xl text-slate-500 mb-2">bookmark_border</span>
          <p className="text-base font-bold text-slate-100">No saved jobs yet</p>
          <p className="text-xs mt-1 text-slate-400 max-w-md mx-auto">
            Click the bookmark icon on any job card in Job Matches to save it here for quick access.
          </p>
          <button
            onClick={() => onNavigate('job_matches')}
            className="mt-5 px-6 py-3 bg-cyan-500 text-slate-900 rounded-full text-xs font-bold hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20 inline-block cursor-pointer hover:scale-105"
          >
            Find Job Matches
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 flex flex-col justify-between hover:border-white/20 transition-all shadow-xl relative"
            >
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-100">{job.title}</h3>
                    <p className="text-xs text-cyan-400 font-bold mt-0.5">{job.company}</p>
                  </div>
                  <span className="bg-cyan-400/10 text-cyan-300 px-3 py-1 rounded-full text-xs font-bold border border-cyan-400/20">
                    {job.matchScore}% Match
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 my-3">
                  <span className="text-xs bg-white/10 text-slate-300 px-3 py-1 rounded-full border border-white/10">
                    {job.location}
                  </span>
                  <span className="text-xs bg-white/10 text-slate-300 px-3 py-1 rounded-full border border-white/10">
                    {job.workType}
                  </span>
                </div>

                <p className="text-xs text-slate-300 line-clamp-3 mb-4 leading-relaxed">
                  {job.snippet}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                <button
                  onClick={() => onToggleSaveJob(job.id)}
                  className="text-xs text-rose-400 hover:underline flex items-center gap-1 font-semibold cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">delete</span>
                  <span>Remove</span>
                </button>

                <button
                  onClick={() => onPrepareForJob(job)}
                  className="bg-cyan-500 text-slate-900 px-5 py-2.5 rounded-full text-xs font-bold hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-1 cursor-pointer hover:scale-105"
                >
                  <span>Prepare</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
