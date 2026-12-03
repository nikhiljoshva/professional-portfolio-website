export interface SkillItem {
  name: string;
  category: 'Programming' | 'Frontend' | 'Database' | 'Tools';
  focusLabel: string;
  familiarity: number; // Represents current student learning & practice progress (0-100)
  description: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  liveUrl: string;
  isPlaceholderLinks: boolean;
}

export const PROFILE = {
  brandName: 'NIKHIL JOSHVA T.',
  fullName: 'Nikhil Joshva T',
  professionalTitle: 'Computer Science Engineering Student (AI & ML)',
  roleLabel: 'Student',
  degreeShort: 'B.Tech. / B.E.',
  degreeFull: 'Bachelor of Engineering (B.E.)',
  department: 'Computer Science (AI & ML)',
  college: 'Reva University',
  expectedGraduation: '2029',
  heroRoles: [
    'Computer Science Student',
    'Aspiring Software Developer',
    'Frontend Developer',
    'Creative Problem Solver',
  ],
  heroDescription:
    'Turning ideas into interactive digital experiences through code, creativity and continuous learning.',
  aboutIntro:
    "Hello! I'm Nikhil, a Computer Science Engineering student passionate about technology, programming and building meaningful digital experiences. I enjoy exploring new technologies, developing websites and solving programming challenges. I am continuously improving my technical skills and transforming my ideas into practical projects. My goal is to become a skilled software developer and create innovative solutions that make a difference.",
  developmentJourney:
    'Starting with core programming fundamentals in C and Python, I moved into building responsive interfaces with HTML, CSS, JavaScript, and React while strengthening my foundation in relational databases using MySQL.',
  careerGoal:
    'Grow into a versatile software developer who bridges thoughtful user experience with solid computer science fundamentals and AI & ML curiosity.',
  interests: [
    'Web Development',
    'Software Development',
    'Programming',
    'Problem Solving',
    'Learning New Technologies',
    'Building Creative Projects',
  ],
  highlights: [
    {
      label: 'Computer Science Student',
      detail: 'AI & ML Specialization',
    },
    {
      label: 'Pursuing 2029 Graduation',
      detail: 'Reva University',
    },
    {
      label: 'Project Enthusiast',
      detail: 'Learning by building',
    },
    {
      label: 'Continuous Learner',
      detail: 'Exploring modern tools',
    },
  ],
  heroImage: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_11.57.55_PM_66a7d963.jpeg',
  // Replace these placeholders with your actual contact links and PDF resume path
  contact: {
    email: 'nikhiljoshva@gmail.com',
    githubHandle: 'github.com/nikhil-joshva-placeholder',
    githubUrl: 'https://github.com/',
    linkedinHandle: 'linkedin.com/in/nikhil-joshva-placeholder',
    linkedinUrl: 'https://linkedin.com/',
    resumePdfUrl: '', // Set to '/resume/Nikhil_Joshva_T_Resume.pdf' once added to public/
  },
};

export const SKILLS: SkillItem[] = [
  {
    name: 'C',
    category: 'Programming',
    focusLabel: 'Foundations & Logic',
    familiarity: 72,
    description: 'Core syntax, memory concepts, pointers, and structured problem solving.',
  },
  {
    name: 'Python',
    category: 'Programming',
    focusLabel: 'Problem Solving & AI/ML Path',
    familiarity: 75,
    description: 'Clean scripting, algorithmic practice, and preparing for AI & ML coursework.',
  },
  {
    name: 'HTML',
    category: 'Frontend',
    focusLabel: 'Semantic Structure',
    familiarity: 84,
    description: 'Accessible semantic markup, forms, and modern document structure.',
  },
  {
    name: 'CSS',
    category: 'Frontend',
    focusLabel: 'Responsive Styling',
    familiarity: 80,
    description: 'Flexbox, Grid layouts, fluid typography, and smooth interface transitions.',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    focusLabel: 'Interactive Web Logic',
    familiarity: 74,
    description: 'DOM manipulation, ES6+ patterns, and dynamic client-side behavior.',
  },
  {
    name: 'React',
    category: 'Frontend',
    focusLabel: 'Component Architecture',
    familiarity: 68,
    description: 'Building reusable UI components, state hooks, and modern single-page apps.',
  },
  {
    name: 'MySQL',
    category: 'Database',
    focusLabel: 'Relational Data',
    familiarity: 66,
    description: 'Schema design, SQL queries, joins, and structured data management.',
  },
  {
    name: 'Git',
    category: 'Tools',
    focusLabel: 'Version Control',
    familiarity: 74,
    description: 'Tracking changes, branching workflows, and clean commit history.',
  },
  {
    name: 'GitHub',
    category: 'Tools',
    focusLabel: 'Code Hosting',
    familiarity: 76,
    description: 'Managing repositories, documenting projects, and collaborating online.',
  },
  {
    name: 'VS Code',
    category: 'Tools',
    focusLabel: 'Development Environment',
    familiarity: 85,
    description: 'Primary editor configured with debugging, linting, and productivity extensions.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'crunch-spot',
    index: '01',
    title: 'CRUNCH SPOT',
    category: 'Food Ordering Website',
    description:
      'A modern food ordering website designed to provide users with an attractive and user-friendly food browsing and ordering experience.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
    features: [
      'Clean menu browsing with category structure',
      'Interactive item selection and order flow',
      'Responsive layout tailored for desktop and mobile',
      'Modern visual presentation focused on usability',
    ],
    image: '/src/assets/images/project_crunch_spot_1796236962899.jpg',
    imageAlt: 'Crunch Spot modern food ordering website showcase on a laptop screen',
    githubUrl: 'https://github.com/',
    liveUrl: '#crunch-spot-preview',
    isPlaceholderLinks: true,
  },
  {
    id: 'interntrack',
    index: '02',
    title: 'INTERNTRACK',
    category: 'Internship Finder Platform',
    description:
      'An internship discovery and application tracking platform designed to help students explore internship opportunities, save interesting positions, prepare for interviews and track their application progress.',
    technologies: ['React', 'JavaScript', 'CSS', 'HTML'],
    features: [
      'Internship discovery across student-friendly roles',
      'Save opportunities for quick follow-up',
      'Application tracking across preparation stages',
      'Interview preparation resources',
      'Student quiz feature for readiness practice',
    ],
    image: '/src/assets/images/project_interntrack_1796236964111.jpg',
    imageAlt: 'InternTrack student internship discovery and tracking platform UI mockup',
    githubUrl: 'https://github.com/',
    liveUrl: '#interntrack-preview',
    isPlaceholderLinks: true,
  },
  {
    id: 'to-do-list',
    index: '03',
    title: 'TO-DO LIST',
    category: 'Task Management Application',
    description:
      'A simple and useful task management application that helps users organize their daily activities and manage tasks efficiently.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Create tasks quickly with clean input flow',
      'Read and review organized daily tasks',
      'Update task details smoothly',
      'Delete tasks no longer needed',
      'Mark tasks as completed with instant visual feedback',
    ],
    image: '/src/assets/images/project_todolist_1796236964923.jpg',
    imageAlt: 'To-Do List dark mode task management application interface preview',
    githubUrl: 'https://github.com/',
    liveUrl: '#todo-preview',
    isPlaceholderLinks: true,
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
];
