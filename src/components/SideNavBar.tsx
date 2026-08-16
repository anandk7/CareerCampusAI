import React from 'react';
import { NavTab } from '../types';

interface SideNavBarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  isMobileMenuOpen: boolean;
  onCloseMobileMenu: () => void;
}

export const SideNavBar: React.FC<SideNavBarProps> = ({
  activeTab,
  setActiveTab,
  isMobileMenuOpen,
  onCloseMobileMenu,
}) => {
  const handleTabClick = (tab: NavTab) => {
    setActiveTab(tab);
    onCloseMobileMenu();
  };

  const navItems: { id: NavTab; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'job_matches', label: 'Job Matches', icon: 'work' },
    { id: 'resume_review', label: 'Resume Review', icon: 'description' },
    { id: 'mock_interview', label: 'Mock Interview', icon: 'psychology' },
    { id: 'readiness_plan', label: 'Readiness Plan', icon: 'assignment' },
    { id: 'saved_jobs', label: 'Saved Jobs', icon: 'bookmark' },
    { id: 'profile', label: 'Profile', icon: 'person' },
  ];

  const content = (
    <aside className="h-full w-[260px] bg-white/5 backdrop-blur-3xl border-r border-white/10 flex flex-col py-8 z-50 overflow-y-auto">
      {/* Brand Header */}
      <div className="px-6 mb-8 flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center shrink-0 shadow-lg shadow-cyan-500/20">
            <span className="material-symbols-outlined text-white text-[22px]">explore</span>
          </div>
          <div>
            <h1 className="font-bold text-lg text-slate-100 tracking-tight truncate">CareerCompass</h1>
            <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">AI Platform</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex-1 flex flex-col gap-2 px-3">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all rounded-2xl text-left cursor-pointer group ${
                isActive
                  ? 'bg-white/10 text-cyan-300 border border-white/15 shadow-lg shadow-cyan-500/10 font-bold'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[20px] transition-colors ${
                  isActive ? 'fill-icon text-cyan-400' : 'group-hover:text-cyan-300'
                }`}
              >
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer Links */}
      <div className="mt-auto px-3 flex flex-col gap-2 pt-6 border-t border-white/10">
        <button
          onClick={() => handleTabClick('settings')}
          className={`flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all rounded-2xl text-left cursor-pointer ${
            activeTab === 'settings'
              ? 'bg-white/10 text-cyan-300 border border-white/15 font-bold'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">settings</span>
          <span>Settings</span>
        </button>

        <button
          onClick={() => handleTabClick('help')}
          className={`flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all rounded-2xl text-left cursor-pointer ${
            activeTab === 'help'
              ? 'bg-white/10 text-cyan-300 border border-white/15 font-bold'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">help</span>
          <span>Help</span>
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <div className="hidden lg:block fixed left-0 top-0 h-full w-[260px] z-50">
        {content}
      </div>

      {/* Mobile Overlay Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobileMenu}
          ></div>
          {/* Sliding drawer */}
          <div className="relative z-10 w-[260px] h-full shadow-2xl">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
