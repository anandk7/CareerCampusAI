import { UserProfile, JobMatch, ReadinessPlan, NotificationItem } from '../types';

export const USER_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuBKaSHFO_NWK-gCxX3Po6WQHoqbvhEv4yBiD-UBZsyN4zTmmUNx7Cb-q1fdyFESIyUTxogiyQ4rKS0k9xz3RxgHWg4xMfWmYZiK8yVurWoaNVNmsAfqdcjAIql2lBzX89kXd9cYBZe0FOzDN375AcRstu-QcOCRE6oGSXfUI9OGTY6BaJK_xeg_4FLBhttMyL7td5cozaoO9N23gYFqnR1H23JCZfJLlUUK6vK_QiOoCLnFxjVwxj7tkQ";
export const COMPANY_LOGO = "https://lh3.googleusercontent.com/aida-public/AB6AXuAe7dUcwt3WPTo6VZAhClxITaVqRoclvRMs6bdMSMSVpujsr_h4YYY2JQhHc4QPdV9dvMDLyQqbMa1sdiHIRjmzydmp86z8lRgJblbPGhvVYjRHWAZE45Pp9GozmBAF3GkkiOKzLW7tXp90zadX8-53S0AzEEEx5-RR-Q2HuY8Hg9iIdEO1qpMd0tuVn087HJWOOv4GcsIOwxXW3m4329fhPKuOaKAwvMVJnO3lfJeEALuO_1Kkg7xO4w";

export const initialUserProfile: UserProfile = {
  targetRole: "Junior Data Analyst",
  experienceLevel: "Entry Level (0-2 years)",
  preferredLocation: "San Francisco, CA (Hybrid)",
  keySkills: ["Data Analysis", "Python", "SQL", "Tableau", "Pandas"],
  resumeFileName: "Alex_Morgan_Data_Resume.pdf",
  resumeText: `Alex Morgan - Junior Data Analyst
Email: alex.morgan@example.com | Phone: (555) 019-2831 | San Francisco, CA

SUMMARY
Enthusiastic Data Analyst with a background in Applied Statistics and Data Science. Proficient in Python, SQL, Pandas, and Tableau with hands-on capstone project experience analyzing large-scale datasets.

SKILLS
- Programming: Python, SQL, R, HTML/CSS
- Data Analysis & Viz: Pandas, NumPy, Tableau, PowerBI, Excel (Pivot tables, VLOOKUP)
- Databases: PostgreSQL, MySQL, SQLite

PROJECTS
Sales Trends Analysis Dashboard (2025)
- Processed 50,000+ transaction records using Python (Pandas/NumPy) to identify regional sales seasonality.
- Designed an interactive Tableau dashboard providing real-time KPI visualization for product managers.

E-Commerce Customer Churn Prediction (2024)
- Built a logistic regression classifier in Python achieving 84% accuracy in predicting customer attrition.
- Conducted exploratory data analysis and feature engineering on user session logs.`,
  consentAccepted: true,
};

export const initialJobs: JobMatch[] = [
  {
    id: "job-1",
    title: "Data Analyst Intern",
    company: "Northstar Analytics",
    companyLogo: COMPANY_LOGO,
    location: "San Francisco, CA",
    workType: "Hybrid",
    employmentType: "Full-time",
    salaryRange: "$30 - $40 / hr",
    matchScore: 92,
    matchReasons: ["Skills overlap", "Entry-level fit", "Python & SQL"],
    whyFit: [
      "Strong overlap with your academic projects involving Python and Pandas data manipulation.",
      "The role requires basic SQL knowledge, which you demonstrated in your 'Sales Dashboard' project.",
      "They are looking for rising seniors or recent grads, fitting your current academic standing perfectly."
    ],
    whatToStrengthen: [
      "Familiarize yourself with Looker or Tableau. While not strictly required, highlighting any data visualization experience will give you an edge.",
      "Prepare to discuss how you handle 'messy' data sets, as the description emphasizes data cleaning tasks."
    ],
    source: "LinkedIn",
    postedAgo: "2h ago",
    snippet: "We are seeking a motivated Data Analyst Intern to join our core analytics team. You will assist in extracting, cleaning, and analyzing data to help drive product decisions. Responsibilities include building daily reporting dashboards, running ad-hoc SQL queries, and collaborating with cross-functional teams...",
    fullDescription: "Northstar Analytics is a fast-growing business intelligence agency located in downtown San Francisco. We empower tech startups and enterprise partners with automated data engineering and predictive insights.\n\nAs a Data Analyst Intern, you will join our core product analytics pod. You will work closely with senior analysts to maintain SQL data pipelines, craft compelling Tableau visualizations, and synthesize user behavioral data into actionable executive summaries.\n\nKey Responsibilities:\n- Execute ad-hoc SQL queries to extract metrics from PostgreSQL databases.\n- Clean and normalize messy multi-source data using Python (Pandas/NumPy).\n- Build automated weekly performance dashboards in Tableau.\n- Present bi-weekly research findings to product and marketing managers.\n\nQualifications:\n- Currently pursuing or recent graduate in Computer Science, Data Science, Statistics, or related field.\n- Hands-on experience with SQL queries (JOINs, aggregations, subqueries).\n- Proficiency in Python data structures and Pandas dataframe manipulation.\n- Strong curiosity and eagerness to learn data visualization best practices.",
    isSaved: true,
  },
  {
    id: "job-2",
    title: "Junior Data Scientist",
    company: "Orbit Labs",
    location: "Remote",
    workType: "Remote",
    employmentType: "Full-time",
    salaryRange: "$85,000 - $105,000 / yr",
    matchScore: 88,
    matchReasons: ["Machine Learning", "Project alignment", "Python Stack"],
    whyFit: [
      "Your E-Commerce Churn Prediction project demonstrates direct experience with machine learning algorithms.",
      "Matches your preferred remote/hybrid working arrangement.",
      "High growth potential in a collaborative remote-first engineering organization."
    ],
    whatToStrengthen: [
      "Enhance your machine learning deployment knowledge (e.g., Docker, FastAPI).",
      "Practice explaining model evaluation metrics (ROC-AUC, Precision/Recall) clearly."
    ],
    source: "Indeed",
    postedAgo: "5h ago",
    snippet: "Orbit Labs is hiring a Junior Data Scientist to assist in building predictive algorithms and user segmentation models. You will work alongside lead data engineers to deploy scalable ML pipelines...",
    fullDescription: "At Orbit Labs, we build next-generation predictive engines for fintech and e-commerce leaders. We are looking for a curious Junior Data Scientist to join our remote team.\n\nYou will participate in end-to-end model development—from data collection and feature extraction to model training, validation, and dashboard integration.",
    isSaved: false,
  },
  {
    id: "job-3",
    title: "Business Intelligence Analyst",
    company: "BrightPath Solutions",
    location: "New York, NY",
    workType: "On-site",
    employmentType: "Full-time",
    salaryRange: "$75,000 - $90,000 / yr",
    matchScore: 85,
    matchReasons: ["Tableau", "Data Viz", "SQL Queries"],
    whyFit: [
      "Direct alignment with your Tableau reporting skills.",
      "Emphasis on stakeholder communication fits your presentation experience."
    ],
    whatToStrengthen: [
      "Develop familiarity with enterprise BI tools like PowerBI and Snowflake.",
      "Gain deeper understanding of supply chain or financial domain metrics."
    ],
    source: "Company Site",
    postedAgo: "1d ago",
    snippet: "BrightPath Solutions is looking for a BI Analyst to turn complex financial datasets into clear, actionable executive dashboards. Strong SQL and Tableau expertise required...",
    fullDescription: "BrightPath Solutions provides enterprise consulting and data strategy. The Business Intelligence Analyst will design visual executive dashboards and streamline weekly reporting workflows.",
    isSaved: false,
  },
  {
    id: "job-4",
    title: "Associate Product Manager (Data)",
    company: "Apex Tech Systems",
    location: "San Francisco, CA",
    workType: "Hybrid",
    employmentType: "Full-time",
    salaryRange: "$95,000 - $115,000 / yr",
    matchScore: 81,
    matchReasons: ["Analytics Background", "Product Focus", "A/B Testing"],
    whyFit: [
      "Combines your statistical analysis skills with high-impact product strategy.",
      "San Francisco location matches your profile preferences."
    ],
    whatToStrengthen: [
      "Prepare user story mapping and product roadmap framework examples.",
      "Review A/B testing statistical significance calculations."
    ],
    source: "Glassdoor",
    postedAgo: "2d ago",
    snippet: "Apex Tech Systems is seeking an Associate Product Manager with strong quantitative background to lead feature experimentation and telemetry analysis...",
    fullDescription: "Work at the intersection of data science and product design. Drive feature prioritization using telemetry data and customer feedback loops.",
    isSaved: false,
  }
];

export const initialReadinessPlan: ReadinessPlan = {
  id: "plan-1",
  targetRole: "Junior Data Analyst",
  company: "TechCorp Solutions Inc.",
  location: "San Francisco, CA (Hybrid)",
  progressPercentage: 40,
  completedMilestones: 2,
  totalMilestones: 5,
  daysRemaining: 3,
  tasks: [
    {
      id: "task-1",
      dayRange: "Day 1-2",
      title: "Tailor resume summary",
      description: "Align objective with Junior Data Analyst keywords.",
      category: "Resume",
      status: "completed",
      isAiSuggested: false,
    },
    {
      id: "task-2",
      dayRange: "Today",
      title: "Add analytics project evidence",
      description: "AI suggests highlighting your Python Capstone project metrics.",
      category: "Portfolio",
      status: "in_progress",
      isAiSuggested: true,
    },
    {
      id: "task-3",
      dayRange: "Day 4-5",
      title: "Complete SQL practice",
      description: "Focus on JOINs and window functions commonly asked in interviews.",
      category: "Technical Skill",
      status: "pending",
      isAiSuggested: false,
    },
    {
      id: "task-4",
      dayRange: "Day 6-7",
      title: "Finish mock interview",
      description: "Complete a behavioral and technical mock session with the AI.",
      category: "Interview Prep",
      status: "pending",
      isAiSuggested: true,
    },
  ],
  latestAiFeedback: {
    fromResumeScan: '"Consider quantifying your impact in your previous internship role. E.g., \'Improved data processing time by 20%.\'"',
    fromMockInterview: '"You communicate clearly, but try using the STAR method more strictly when answering conflict resolution questions."',
  },
};

export const initialNotifications: NotificationItem[] = [
  {
    id: "n-1",
    title: "Match Score Updated",
    message: "Northstar Analytics updated their job description. Your fit score is now 92%!",
    time: "10m ago",
    read: false,
    type: "ai",
  },
  {
    id: "n-2",
    title: "Mock Interview Tip",
    message: "AI recommends reviewing SQL window functions (ROW_NUMBER, RANK) before your next practice session.",
    time: "2h ago",
    read: false,
    type: "ai",
  },
  {
    id: "n-3",
    title: "New Opening Found",
    message: "Apex Tech Systems posted 'Associate Product Manager (Data)' in San Francisco.",
    time: "1d ago",
    read: true,
    type: "job",
  },
];
