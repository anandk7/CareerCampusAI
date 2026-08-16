export type NavTab = 
  | 'home'
  | 'job_matches'
  | 'resume_review'
  | 'mock_interview'
  | 'readiness_plan'
  | 'saved_jobs'
  | 'profile'
  | 'settings'
  | 'help';

export interface UserProfile {
  targetRole: string;
  experienceLevel: string;
  preferredLocation: string;
  keySkills: string[];
  resumeFileName?: string;
  resumeText?: string;
  consentAccepted: boolean;
}

export interface JobMatch {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  workType: 'Hybrid' | 'Remote' | 'On-site';
  employmentType: 'Full-time' | 'Internship' | 'Part-time' | 'Contract';
  salaryRange?: string;
  matchScore: number;
  matchReasons: string[];
  whyFit: string[];
  whatToStrengthen: string[];
  source: string;
  postedAgo: string;
  snippet: string;
  fullDescription?: string;
  isSaved?: boolean;
}

export interface DailyTask {
  id: string;
  dayRange: string;
  title: string;
  description: string;
  category: 'Resume' | 'Portfolio' | 'Technical Skill' | 'Interview Prep' | string;
  status: 'completed' | 'in_progress' | 'pending';
  isAiSuggested?: boolean;
}

export interface ReadinessPlan {
  id: string;
  targetRole: string;
  company: string;
  location: string;
  progressPercentage: number;
  completedMilestones: number;
  totalMilestones: number;
  daysRemaining: number;
  tasks: DailyTask[];
  latestAiFeedback: {
    fromResumeScan: string;
    fromMockInterview: string;
  };
}

export interface ResumeAnalysis {
  atsScore: number;
  strengths: string[];
  weaknesses: string[];
  quantifiedImpactSuggestions: string[];
  missingKeywords: string[];
  improvedBullets: string[];
}

export interface MockInterviewMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  feedback?: string;
  score?: number;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'ai' | 'job' | 'system';
}
