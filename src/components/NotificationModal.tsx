import React from 'react';
import { NotificationItem } from '../types';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div className="relative z-10 w-full max-w-sm bg-[#0a0f1d]/90 backdrop-blur-3xl border-l border-white/10 h-full shadow-2xl flex flex-col p-6 overflow-hidden">
        <div className="flex justify-between items-center pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-cyan-400">notifications</span>
            <h3 className="font-bold text-base text-slate-100">Notifications</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-slate-100 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex justify-between items-center py-3">
          <span className="text-xs text-slate-400 font-medium">Recent Updates</span>
          <button
            onClick={onMarkAllRead}
            className="text-xs text-cyan-400 hover:underline font-bold cursor-pointer"
          >
            Mark all read
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-2xl border transition-all ${
                n.read
                  ? 'bg-white/5 border-white/10 opacity-70'
                  : 'bg-white/10 border-cyan-400/50 shadow-lg shadow-cyan-500/10'
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <h4 className="text-xs font-bold text-slate-100">{n.title}</h4>
                <span className="text-[10px] text-slate-400">{n.time}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{n.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
