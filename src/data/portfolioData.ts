/**
 * CENTRAL EDITABLE PORTFOLIO DATA
 * ------------------------------------------------------------------
 * Edit this file to update permanent public content across your portfolio:
 * - Personal identity, bio & social links
 * - Portrait asset path (/public/images/profile.jpg)
 * - Education & Learning Journey milestones
 * - Technical skills, Soft skills, Learning topics & Interests
 * - Projects & Certificates (both start intentionally empty)
 * - Achievements & Contact details
 */

export interface SocialLink {
  id: 'github' | 'linkedin' | 'instagram' | 'email';
  label: string;
  url: string;
  handle: string;
}

export interface JourneyEntry {
  id: string;
  stage: string;
  title: string;
  organization: string;
  timeframe: string;
  summary: string;
  type: 'education' | 'milestone' | 'project';
}

export interface EducationEntry {
  id: string;
  institution: string;
  course: string;
  specialization: string;
  year: string;
  description: string;
  highlights: string[];
}

export type SkillCategory =
  | 'Programming'
  | 'Web Development'
  | 'Database'
  | 'Tools'
  | 'AI / ML'
  | 'Other';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  note?: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  objective: string;
  solution: string;
  role: string;
  challenges: string[];
  workflow: string[];
  futureImprovements: string[];
  resultsNote?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web' | 'AI & ML' | 'Mobile' | 'Systems' | 'Other';
  status: 'Completed' | 'In Progress' | 'Prototype';
  dateYear: string;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  screenshots: string[];
  tags: string[];
  features: string[];
  githubUrl: string;
  liveDemoUrl: string;
  additionalNotes?: string;
  caseStudy: ProjectCaseStudy;
}

export interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  imageUrl?: string;
  credentialUrl?: string;
}

export type AchievementCategory = 'Chess' | 'Sports' | 'Academic' | 'Competition' | 'Other';

export interface AchievementItem {
  id: string;
  title: string;
  category: AchievementCategory;
  level: string;
  placement: string;
  discipline: string;
  description: string;
}

export interface EventItem {
  id: string;
  title: string;
  category: 'Workshop' | 'Hackathon' | 'Seminar' | 'Training' | 'Competition';
  organizer: string;
  date: string;
  description: string;
  imageUrl?: string;
}

export interface LearningItem {
  id: string;
  topic: string;
  focusArea: string;
  status: string;
  nextStep: string;
}

export interface BeyondCodingItem {
  id: string;
  title: string;
  category: string;
  description: string;
}

export const portfolioData = {
  brand: {
    wordmark: 'BASAVARAJ.',
    fullName: 'Basavaraj B Gowda',
    firstName: 'Basavaraj',
    lastName: 'B Gowda',
    kicker: 'Computer Science · AI & ML',
    heroHeadline: 'Building ideas into intelligent experiences.',
    roleLine: 'Computer Science Engineering Student · AI & ML Enthusiast · Project Builder',
    shortRole: 'AI & ML Student · Project Builder',
    heroIntro:
      "I'm a computer science engineering student at REVA University exploring artificial intelligence, machine learning, and software engineering—focused on turning thoughtful concepts into clear, reliable digital experiences.",
    college: 'REVA University',
    course: 'B.Tech Computer Science Engineering (AI & ML)',
  },

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: '',
      handle: 'Add GitHub URL in Owner Studio or portfolioData.ts',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: '',
      handle: 'Add LinkedIn URL in Owner Studio or portfolioData.ts',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: '',
      handle: 'Add Instagram ID in Owner Studio or portfolioData.ts',
    },
    {
      id: 'email',
      label: 'Email',
      url: 'mailto:basavarajbgowda0@gmail.com',
      handle: 'basavarajbgowda0@gmail.com',
    },
  ] as SocialLink[],

  about: {
    // Dedicated replaceable portrait path inside public/images/profile.jpg
    defaultImage: '/images/profile.jpg',
    headline: 'Curious by nature, engineering with purpose.',
    paragraphs: [
      "I'm Basavaraj B Gowda, a B.Tech Computer Science Engineering student specializing in Artificial Intelligence & Machine Learning at REVA University.",
      'Building on a Diploma in Computer Science, my focus sits at the intersection of core programming fundamentals and intelligent systems—moving from structured code in C and Python to relational databases, modern web interfaces, and machine learning workflows.',
      'Beyond the screen, discipline forged on badminton courts, kabaddi mats, and tournament chess boards informs how I debug, collaborate, and steadily grow as a computer science student and project builder.',
    ],
    focusAreas: [
      {
        label: 'University & Degree',
        value: 'B.Tech CSE (AI & ML) · REVA University',
      },
      {
        label: 'Prior Technical Track',
        value: 'Diploma in Computer Science',
      },
      {
        label: 'Core Focus',
        value: 'Artificial Intelligence, Machine Learning & Project Building',
      },
      {
        label: 'Current Track',
        value: 'AI & ML Student & Project Builder',
      },
    ],
  },

  journey: [
    {
      id: 'journey-diploma',
      stage: '01',
      title: 'Diploma in Computer Science',
      organization: 'Computer Science Track (Editable)',
      timeframe: 'Foundation Phase',
      summary:
        'Built strong grounding in core programming logic, computer architecture, relational databases, and practical lab development prior to B.Tech.',
      type: 'education',
    },
    {
      id: 'journey-btech',
      stage: '02',
      title: 'B.Tech in Computer Science Engineering (AI & ML)',
      organization: 'REVA University',
      timeframe: 'Current',
      summary:
        'Pursuing undergraduate engineering in Computer Science with a specialization in Artificial Intelligence & Machine Learning, expanding into intelligent workflows and full-stack software.',
      type: 'education',
    },
    {
      id: 'journey-aiml',
      stage: '03',
      title: 'Exploring Applied AI, ML & Web Engineering',
      organization: 'Self-Directed Learning',
      timeframe: 'Ongoing',
      summary:
        'Practicing Python-based machine learning concepts alongside structured SQL and frontend web craftsmanship to bring real ideas to life.',
      type: 'milestone',
    },
  ] as JourneyEntry[],

  education: [
    {
      id: 'edu-reva',
      institution: 'REVA University',
      course: 'B.Tech in Computer Science Engineering',
      specialization: 'Artificial Intelligence & Machine Learning (AI & ML)',
      year: 'Current · Edit batch years in Owner Studio',
      description:
        'Undergraduate engineering curriculum uniting computer science core foundations, data handling, and artificial intelligence & machine learning principles.',
      highlights: [
        'Artificial Intelligence & Machine Learning fundamentals',
        'Python & C programming problem solving',
        'Relational database systems & SQL',
        'Modern web development & software engineering',
      ],
    },
    {
      id: 'edu-diploma',
      institution: 'Diploma Institution (Editable)',
      course: 'Diploma in Computer Science',
      specialization: 'Computer Science & Engineering Foundations',
      year: 'Completed · Edit dates in Owner Studio',
      description:
        'Practical technical diploma focusing on core programming, web basics, database querying, and software lab fundamentals.',
      highlights: [
        'Procedural programming in C',
        'Web fundamentals with HTML & CSS',
        'Database querying with SQL',
        'Version control & collaborative tooling',
      ],
    },
  ] as EducationEntry[],

  technicalSkills: [
    {
      id: 'skill-c',
      name: 'C',
      category: 'Programming',
      note: 'Procedural logic, pointers & core computer science foundations',
    },
    {
      id: 'skill-python',
      name: 'Python',
      category: 'Programming',
      note: 'Problem solving, scripting & AI/ML data workflows',
    },
    {
      id: 'skill-html',
      name: 'HTML',
      category: 'Web Development',
      note: 'Semantic document structure & accessible web markup',
    },
    {
      id: 'skill-css',
      name: 'CSS',
      category: 'Web Development',
      note: 'Responsive layouts, typography & clean visual styling',
    },
    {
      id: 'skill-sql',
      name: 'SQL',
      category: 'Database',
      note: 'Relational schema design & structured querying',
    },
    {
      id: 'skill-ai',
      name: 'Artificial Intelligence Fundamentals',
      category: 'AI / ML',
      note: 'Reasoning concepts, search & intelligent system design',
    },
    {
      id: 'skill-ml',
      name: 'Machine Learning Fundamentals',
      category: 'AI / ML',
      note: 'Supervised & unsupervised concepts and model pipelines',
    },
    {
      id: 'skill-vscode',
      name: 'VS Code',
      category: 'Tools',
      note: 'Primary code editor & debugging workflow',
    },
    {
      id: 'skill-git',
      name: 'Git',
      category: 'Tools',
      note: 'Version control, branching & commit history',
    },
    {
      id: 'skill-github',
      name: 'GitHub',
      category: 'Tools',
      note: 'Repository hosting & collaborative software management',
    },
  ] as SkillItem[],

  // Starts intentionally empty — no fictional projects.
  projects: [] as ProjectItem[],

  // Starts intentionally empty — no fictional certificates.
  certificates: [] as CertificateItem[],

  achievements: [
    {
      id: 'ach-badminton',
      title: 'Badminton',
      category: 'Sports',
      level: 'Taluk Level',
      placement: '1st Place',
      discipline: 'Singles / Tournament',
      description:
        'Secured 1st Place at the Taluk Level Badminton competition, reflecting focus, agility, and competitive composure.',
    },
    {
      id: 'ach-chess',
      title: 'Chess',
      category: 'Chess',
      level: 'District Level',
      placement: '2nd Place',
      discipline: 'Mind Sport · Strategy',
      description:
        'Earned 2nd Place at the District Level Chess tournament through structured strategic planning and pattern recognition.',
    },
    {
      id: 'ach-kabaddi',
      title: 'Kabaddi',
      category: 'Sports',
      level: 'Taluk Level',
      placement: '2nd Place',
      discipline: 'Team Sport · Coordination',
      description:
        'Achieved 2nd Place at the Taluk Level Kabaddi tournament, strengthening on-field teamwork, quick decision-making, and resilience.',
    },
  ] as AchievementItem[],

  events: [] as EventItem[],

  softSkills: [
    {
      name: 'Teamwork',
      detail: 'Collaborating effectively across academic teams and competitive sports.',
    },
    {
      name: 'Problem Solving',
      detail: 'Breaking unfamiliar challenges into logical, testable steps.',
    },
    {
      name: 'Communication',
      detail: 'Sharing technical concepts clearly and listening actively.',
    },
    {
      name: 'Adaptability',
      detail: 'Picking up new languages, tools, and workflows steadily.',
    },
    {
      name: 'Leadership',
      detail: 'Taking initiative and supporting peers toward shared goals.',
    },
    {
      name: 'Creativity',
      detail: 'Designing thoughtful interfaces and practical digital solutions.',
    },
  ],

  currentlyLearning: [
    {
      id: 'learn-ml',
      topic: 'Machine Learning Workflows',
      focusArea: 'AI / ML · Python',
      status: 'Exploring',
      nextStep: 'Build end-to-end classification & prediction mini-projects',
    },
    {
      id: 'learn-web',
      topic: 'Modern Frontend & Full-Stack Web Apps',
      focusArea: 'Web Development',
      status: 'Practicing',
      nextStep: 'Connect clean UI architectures with structured SQL databases',
    },
    {
      id: 'learn-dsa',
      topic: 'Problem Solving & Core CS Fundamentals',
      focusArea: 'C · Python · SQL',
      status: 'Ongoing',
      nextStep: 'Strengthen algorithmic thinking and database query design',
    },
  ] as LearningItem[],

  beyondCoding: [
    {
      id: 'beyond-sports',
      title: 'Competitive Sports',
      category: 'Athletics',
      description: 'Active in Badminton and Kabaddi, valuing discipline, stamina, and team spirit.',
    },
    {
      id: 'beyond-chess',
      title: 'Chess & Strategy',
      category: 'Mind Sports',
      description: 'District-level chess competitor who enjoys tactical thinking and endgame study.',
    },
    {
      id: 'beyond-tech',
      title: 'Applied AI & Interface Craft',
      category: 'Technology',
      description: 'Following advancements in machine learning, developer tooling, and clean digital design.',
    },
  ] as BeyondCodingItem[],

  resume: {
    pdfUrl: '',
    fileName: 'Basavaraj_B_Gowda_Resume.pdf',
    lastUpdatedNote: 'No static PDF linked yet — add your PDF to /public or preview one locally.',
  },

  contact: {
    headline: "Have an idea? Let's build something meaningful.",
    email: 'basavarajbgowda0@gmail.com',
    location: 'Bengaluru / Karnataka, India · REVA University',
    formEndpoint: '',
  },
};
