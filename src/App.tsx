/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { NavTab, UserProfile, JobMatch, ReadinessPlan, NotificationItem } from './types';
import {
  initialUserProfile,
  initialJobs,
  initialReadinessPlan,
  initialNotifications,
} from './data/mockData';
import { TopNavBar } from './components/TopNavBar';
import { SideNavBar } from './components/SideNavBar';
import { HomeScreen } from './components/HomeScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { JobMatchesScreen } from './components/JobMatchesScreen';
import { ReadinessPlanScreen } from './components/ReadinessPlanScreen';
import { ResumeReviewScreen } from './components/ResumeReviewScreen';
import { MockInterviewScreen } from './components/MockInterviewScreen';
import { SavedJobsScreen } from './components/SavedJobsScreen';
import { NotificationModal } from './components/NotificationModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [profile, setProfile] = useState<UserProfile>(initialUserProfile);
  const [jobs, setJobs] = useState<JobMatch[]>(initialJobs);
  const [selectedJob, setSelectedJob] = useState<JobMatch>(initialJobs[0]);
  const [plan, setPlan] = useState<ReadinessPlan>(initialReadinessPlan);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);

  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isLoadingMatches, setIsLoadingMatches] = useState(false);

  // Toggle Save Job
  const handleToggleSaveJob = (jobId: string) => {
    setJobs((prevJobs) =>
      prevJobs.map((j) => (j.id === jobId ? { ...j, isSaved: !j.isSaved } : j))
    );
  };

  // Trigger AI Job Matches Refresh
  const handleRefreshMatches = async () => {
    setIsLoadingMatches(true);
    try {
      const res = await fetch('/api/ai/match-jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile, jobs }),
      });
      const data = await res.json();
      if (data.jobs && Array.isArray(data.jobs)) {
        setJobs(data.jobs);
        if (data.jobs.length > 0) {
          setSelectedJob(data.jobs[0]);
        }
      }
    } catch (e) {
      console.error('Failed to refresh matches:', e);
    } finally {
      setIsLoadingMatches(false);
    }
  };

  // Action when user clicks "Prepare for this job"
  const handlePrepareForJob = async (job: JobMatch) => {
    setSelectedJob(job);
    const updatedPlan: ReadinessPlan = {
      ...plan,
      targetRole: job.title,
      company: job.company,
      location: job.location,
      daysRemaining: 7,
    };
    setPlan(updatedPlan);

    // Call server to generate tailored plan if API key exists
    try {
      const res = await fetch('/api/ai/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: job.title,
          company: job.company,
          skills: profile.keySkills,
        }),
      });
      const data = await res.json();
      if (data.tasks && Array.isArray(data.tasks)) {
        setPlan((prev) => ({
          ...prev,
          tasks: data.tasks,
          completedMilestones: data.tasks.filter((t: any) => t.status === 'completed').length,
          totalMilestones: data.tasks.length,
          progressPercentage: Math.round(
            (data.tasks.filter((t: any) => t.status === 'completed').length / data.tasks.length) * 100
          ),
        }));
      }
    } catch (e) {
      console.error(e);
    }

    setActiveTab('readiness_plan');
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="bg-[#030712] text-slate-100 min-h-screen font-sans flex flex-col antialiased relative overflow-x-hidden">
      {/* Ambient Radial Gradient Background Elements */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 0% 0%, #1e3a8a 0%, transparent 40%), radial-gradient(circle at 100% 100%, #581c87 0%, transparent 40%), radial-gradient(circle at 80% 20%, #1e40af 0%, transparent 30%)',
        }}
      ></div>

      {/* Top Navbar */}
      <TopNavBar
        profile={profile}
        notifications={notifications}
        onOpenNotifications={() => setIsNotificationOpen(true)}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onNavigateToProfile={() => setActiveTab('profile')}
      />

      {/* Side Navigation Bar */}
      <SideNavBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMobileMenuOpen={isMobileMenuOpen}
        onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Canvas Container */}
      <main className="lg:ml-[260px] pt-16 min-h-screen flex-1 flex flex-col relative z-10">
        {activeTab === 'home' && (
          <HomeScreen
            onNavigate={setActiveTab}
            profile={profile}
            plan={plan}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileScreen
            profile={profile}
            setProfile={setProfile}
            onNavigate={setActiveTab}
            onRefreshMatches={handleRefreshMatches}
          />
        )}

        {activeTab === 'job_matches' && (
          <JobMatchesScreen
            jobs={jobs}
            profile={profile}
            selectedJob={selectedJob}
            setSelectedJob={setSelectedJob}
            onPrepareForJob={handlePrepareForJob}
            onToggleSaveJob={handleToggleSaveJob}
            onRefreshMatches={handleRefreshMatches}
            isLoadingMatches={isLoadingMatches}
          />
        )}

        {activeTab === 'readiness_plan' && (
          <ReadinessPlanScreen
            plan={plan}
            setPlan={setPlan}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'resume_review' && (
          <ResumeReviewScreen
            profile={profile}
            setProfile={setProfile}
          />
        )}

        {activeTab === 'mock_interview' && (
          <MockInterviewScreen
            profile={profile}
          />
        )}

        {activeTab === 'saved_jobs' && (
          <SavedJobsScreen
            jobs={jobs}
            onPrepareForJob={handlePrepareForJob}
            onToggleSaveJob={handleToggleSaveJob}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'settings' && (
          <div className="max-w-3xl mx-auto px-6 py-12 text-center w-full">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <span className="material-symbols-outlined text-3xl text-white">settings</span>
            </div>
            <h2 className="text-3xl font-bold text-slate-100 tracking-tight">Settings</h2>
            <p className="text-sm text-slate-400 mt-2">
              Manage account preferences, AI model engines, and privacy settings.
            </p>

            <div className="mt-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 text-left space-y-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-100">AI Model Engine</h4>
                  <p className="text-xs text-slate-400">Server-side Gemini 3.6 Flash</p>
                </div>
                <span className="bg-cyan-400/10 text-cyan-300 border border-cyan-400/20 px-3 py-1 rounded-full text-xs font-semibold">
                  Active
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-100">Data Retention</h4>
                  <p className="text-xs text-slate-400">Keep resume & session transcripts locally</p>
                </div>
                <button
                  onClick={() => alert('Local state reset.')}
                  className="px-4 py-2 bg-rose-500/10 text-rose-300 rounded-full border border-rose-500/20 text-xs font-semibold hover:bg-rose-500/20 transition-all cursor-pointer"
                >
                  Clear My Data
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'help' && (
          <div className="max-w-3xl mx-auto px-6 py-12 w-full">
            <div className="w-16 h-16 mb-4 rounded-2xl bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <span className="material-symbols-outlined text-3xl text-white">help</span>
            </div>
            <h2 className="text-3xl font-bold text-slate-100 tracking-tight mb-2">Help & Support</h2>
            <p className="text-sm text-slate-300 mb-8">
              Learn how CareerCompass AI helps you discover jobs, optimize your resume, and ace your interviews.
            </p>

            <div className="space-y-4">
              <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-xl">
                <h3 className="text-base font-bold text-cyan-400 mb-2">How does AI Job Matching work?</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Our algorithm extracts key requirements from live job descriptions and evaluates them against your target role, skill set, and resume experience to calculate a Match Score and highlight specific fit reasons.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-xl">
                <h3 className="text-base font-bold text-cyan-400 mb-2">How do I prepare for a specific job?</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  On any opening card in Job Matches, click "Prepare for this job". CareerCompass AI generates a 7-Day Readiness Plan with tailored milestones, resume keyword suggestions, and custom mock interview scenarios.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Notifications Drawer */}
      <NotificationModal
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        notifications={notifications}
        onMarkAllRead={handleMarkAllNotificationsRead}
      />
    </div>
  );
}
