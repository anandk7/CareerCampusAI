import React, { useState } from 'react';
import { ReadinessPlan, NavTab, DailyTask } from '../types';

interface ReadinessPlanScreenProps {
  plan: ReadinessPlan;
  setPlan: React.Dispatch<React.SetStateAction<ReadinessPlan>>;
  onNavigate: (tab: NavTab) => void;
}

export const ReadinessPlanScreen: React.FC<ReadinessPlanScreenProps> = ({
  plan,
  setPlan,
  onNavigate,
}) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('Technical Skill');
  const [showAddTask, setShowAddTask] = useState(false);

  const toggleTaskStatus = (taskId: string) => {
    const updatedTasks = plan.tasks.map((task) => {
      if (task.id === taskId) {
        const nextStatus = task.status === 'completed' ? 'pending' : 'completed';
        return { ...task, status: nextStatus as DailyTask['status'] };
      }
      return task;
    });

    const completedCount = updatedTasks.filter((t) => t.status === 'completed').length;
    const progress = Math.round((completedCount / updatedTasks.length) * 100);

    setPlan({
      ...plan,
      tasks: updatedTasks,
      progressPercentage: progress,
      completedMilestones: completedCount,
      totalMilestones: updatedTasks.length,
    });
  };

  const handleAddNewTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: DailyTask = {
      id: `task-${Date.now()}`,
      dayRange: 'Custom Task',
      title: newTaskTitle.trim(),
      description: 'User created milestone item.',
      category: newTaskCategory,
      status: 'pending',
      isAiSuggested: false,
    };

    const updatedTasks = [...plan.tasks, newTask];
    const completedCount = updatedTasks.filter((t) => t.status === 'completed').length;

    setPlan({
      ...plan,
      tasks: updatedTasks,
      completedMilestones: completedCount,
      totalMilestones: updatedTasks.length,
      progressPercentage: Math.round((completedCount / updatedTasks.length) * 100),
    });

    setNewTaskTitle('');
    setShowAddTask(false);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-6 md:py-8 w-full">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight mb-2">
            Your 7-Day Readiness Plan
          </h2>
          <p className="text-sm sm:text-base text-slate-300 flex items-center gap-2">
            <span className="material-symbols-outlined text-cyan-400 text-[18px]">track_changes</span>
            <span>
              You are preparing for:{' '}
              <strong className="text-slate-100 font-bold">{plan.targetRole}</strong> at{' '}
              <span className="text-cyan-300 font-bold">{plan.company}</span>
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('resume_review')}
            className="px-5 py-2.5 bg-white/5 border border-white/10 text-slate-100 rounded-full text-xs font-semibold hover:bg-white/10 transition-all backdrop-blur-md cursor-pointer"
          >
            Review resume suggestions
          </button>
          <button
            onClick={() => onNavigate('mock_interview')}
            className="px-5 py-2.5 bg-cyan-500 text-slate-900 rounded-full text-xs font-bold hover:bg-cyan-400 transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/20 cursor-pointer hover:scale-105"
          >
            <span className="material-symbols-outlined text-sm">play_arrow</span>
            <span>Start mock interview</span>
          </button>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left Column (Main Plan) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Progress Card */}
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <span className="material-symbols-outlined text-cyan-400">donut_large</span>
                <span>Preparation progress</span>
              </h3>
              <span className="text-3xl font-extrabold text-cyan-400">{plan.progressPercentage}%</span>
            </div>

            <div className="w-full bg-white/10 rounded-full h-3 mb-4 overflow-hidden border border-white/5">
              <div
                className="bg-gradient-to-r from-cyan-400 to-blue-500 h-3 rounded-full transition-all duration-500 shadow-md shadow-cyan-500/30"
                style={{ width: `${plan.progressPercentage}%` }}
              ></div>
            </div>

            <div className="flex justify-between text-xs font-medium text-slate-300">
              <span>Tracker: {plan.completedMilestones} of {plan.totalMilestones} major milestones completed</span>
              <span>{plan.daysRemaining} days remaining</span>
            </div>
          </div>

          {/* Daily Tasks Bento Grid */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-100">Daily Tasks</h3>
              <button
                onClick={() => setShowAddTask(!showAddTask)}
                className="text-xs text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer font-bold"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
                <span>{showAddTask ? 'Cancel' : 'Add Custom Task'}</span>
              </button>
            </div>

            {showAddTask && (
              <form onSubmit={handleAddNewTask} className="mb-4 p-4 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl flex flex-col sm:flex-row gap-3 shadow-xl">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Task title (e.g. Practice SQL Window Functions)..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:border-cyan-400/50 outline-none placeholder:text-slate-500"
                />
                <select
                  value={newTaskCategory}
                  onChange={(e) => setNewTaskCategory(e.target.value)}
                  className="bg-[#0a0f1d] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:border-cyan-400/50 outline-none"
                >
                  <option value="Technical Skill">Technical Skill</option>
                  <option value="Resume">Resume</option>
                  <option value="Portfolio">Portfolio</option>
                  <option value="Interview Prep">Interview Prep</option>
                </select>
                <button
                  type="submit"
                  className="bg-cyan-500 text-slate-900 px-5 py-2.5 rounded-full text-xs font-bold hover:bg-cyan-400 transition-all cursor-pointer shadow-md shadow-cyan-500/20"
                >
                  Add
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {plan.tasks.map((task) => {
                const isCompleted = task.status === 'completed';
                return (
                  <div
                    key={task.id}
                    onClick={() => toggleTaskStatus(task.id)}
                    className={`bg-white/5 backdrop-blur-2xl border rounded-3xl p-5 relative overflow-hidden cursor-pointer transition-all shadow-xl ${
                      isCompleted
                        ? 'border-white/10 opacity-70'
                        : task.isAiSuggested
                        ? 'border-cyan-400/40 hover:border-cyan-400/70 shadow-cyan-500/5'
                        : 'border-white/10 hover:border-white/20'
                    }`}
                  >
                    {isCompleted && (
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-slate-500"></div>
                    )}
                    {!isCompleted && task.isAiSuggested && (
                      <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-400"></div>
                    )}

                    <div className="flex justify-between items-start mb-3">
                      <div
                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 ${
                          task.isAiSuggested
                            ? 'bg-cyan-400/10 text-cyan-300 border border-cyan-400/20'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {task.isAiSuggested && (
                          <span className="material-symbols-outlined text-[12px]">auto_awesome</span>
                        )}
                        <span>{task.dayRange}</span>
                      </div>

                      <button
                        type="button"
                        className="text-cyan-400 p-0.5 cursor-pointer"
                        aria-label="Toggle task"
                      >
                        {isCompleted ? (
                          <span className="material-symbols-outlined fill-icon text-cyan-400">
                            check_circle
                          </span>
                        ) : (
                          <span className="material-symbols-outlined text-slate-500">
                            radio_button_unchecked
                          </span>
                        )}
                      </button>
                    </div>

                    <h4
                      className={`text-sm font-bold mb-1.5 ${
                        isCompleted ? 'text-slate-400 line-through' : 'text-slate-100'
                      }`}
                    >
                      {task.title}
                    </h4>

                    <p
                      className={`text-xs mb-4 leading-relaxed ${
                        isCompleted ? 'text-slate-500 line-through' : 'text-slate-300'
                      }`}
                    >
                      {task.description}
                    </p>

                    <div className="flex gap-2 flex-wrap">
                      <span className="inline-block bg-white/10 text-slate-300 px-2.5 py-1 rounded-full text-[10px] font-semibold border border-white/10">
                        {task.category}
                      </span>
                      {task.isAiSuggested && !isCompleted && (
                        <span className="inline-block bg-cyan-400/10 text-cyan-300 px-2.5 py-1 rounded-full text-[10px] font-semibold border border-cyan-400/20">
                          High Impact
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (Contextual Side Cards) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Side Card 1: Target Opening */}
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-xl">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4 border-b border-white/10 pb-3">
              Selected target opening
            </h3>

            <div className="flex items-start gap-3.5 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-2xl border border-white/10 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-cyan-400">business</span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-100">{plan.targetRole}</h4>
                <p className="text-xs text-cyan-400 font-bold">{plan.company}</p>
                <p className="font-mono text-[11px] text-slate-400 mt-0.5">{plan.location}</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <span className="material-symbols-outlined text-[16px] text-cyan-400">check</span>
                <span>SQL Proficiency required</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <span className="material-symbols-outlined text-[16px] text-cyan-400">check</span>
                <span>Python / Pandas preferred</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="material-symbols-outlined text-[16px]">horizontal_rule</span>
                <span>0-2 years experience</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('job_matches')}
              className="text-cyan-400 font-bold text-xs hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>View match details</span>
              <span className="material-symbols-outlined text-xs">open_in_new</span>
            </button>
          </div>

          {/* Side Card 2: AI Feedback */}
          <div className="bg-white/5 backdrop-blur-2xl border border-cyan-400/30 rounded-3xl p-6 shadow-xl relative overflow-hidden">
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
              <span>Latest AI feedback</span>
            </h3>

            <div className="space-y-3.5 relative z-10">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 border-l-2 border-l-cyan-400">
                <p className="text-[11px] font-bold text-slate-400 mb-1">From Resume Scan:</p>
                <p className="text-xs text-slate-200 italic leading-relaxed">
                  {plan.latestAiFeedback.fromResumeScan}
                </p>
              </div>

              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 border-l-2 border-l-purple-400">
                <p className="text-[11px] font-bold text-slate-400 mb-1">From Mock Interview:</p>
                <p className="text-xs text-slate-200 italic leading-relaxed">
                  {plan.latestAiFeedback.fromMockInterview}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Trust Note */}
      <div className="mt-10 border-t border-white/10 pt-6 pb-8 flex justify-center">
        <p className="font-mono text-xs text-slate-400 flex items-center gap-2 max-w-2xl text-center leading-relaxed">
          <span className="material-symbols-outlined text-[16px]">info</span>
          <span>
            Verify suggestions before adding them to your resume. CareerCompass AI does not guarantee interview outcomes.
          </span>
        </p>
      </div>
    </div>
  );
};
