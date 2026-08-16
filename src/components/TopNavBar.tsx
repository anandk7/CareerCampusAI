import React, { useState } from 'react';
import { UserProfile, NotificationItem } from '../types';
import { USER_AVATAR } from '../data/mockData';

interface TopNavBarProps {
  profile: UserProfile;
  notifications: NotificationItem[];
  onOpenNotifications: () => void;
  onToggleMobileMenu: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onNavigateToProfile: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  notifications,
  onOpenNotifications,
  onToggleMobileMenu,
  searchQuery,
  setSearchQuery,
  onNavigateToProfile,
}) => {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <nav className="docked full-width top-0 bg-white/5 backdrop-blur-3xl border-b border-white/10 flex justify-between items-center h-16 lg:ml-[260px] px-4 sm:px-6 md:px-10 w-full lg:w-[calc(100%-260px)] fixed top-0 z-40">
      {/* Left side: Mobile Menu Button + Search Bar */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="lg:hidden p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all cursor-pointer"
          aria-label="Open menu"
        >
          <span className="material-symbols-outlined text-[24px]">menu</span>
        </button>

        <div className="relative w-48 sm:w-72">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
            search
          </span>
          <input
            className="w-full h-9 pl-10 pr-4 rounded-full border border-white/10 bg-white/5 text-slate-100 text-xs focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/30 outline-none transition-all placeholder:text-slate-500 backdrop-blur-md"
            placeholder="Search opportunities, skills..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Right side: Notifications + User Avatar */}
      <div className="flex items-center gap-3 sm:gap-5">
        <button
          onClick={onOpenNotifications}
          className="text-slate-300 hover:text-cyan-300 transition-all flex items-center justify-center relative p-2 rounded-full hover:bg-white/10 border border-transparent hover:border-white/10 cursor-pointer"
          aria-label="Notifications"
        >
          <span className="material-symbols-outlined text-[22px]">notifications</span>
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full border-2 border-[#030712] shadow-sm shadow-cyan-400"></span>
          )}
        </button>

        <div
          onClick={onNavigateToProfile}
          className="w-9 h-9 rounded-full overflow-hidden border border-white/20 hover:border-cyan-400/80 transition-all cursor-pointer shrink-0 shadow-md hover:scale-105"
          title="View Profile"
        >
          <img
            alt="Student avatar"
            className="w-full h-full object-cover"
            src={USER_AVATAR}
          />
        </div>
      </div>
    </nav>
  );
};
