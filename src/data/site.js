import aspireCertificateImage from '../assets/aspire-certificate.webp';
import deloitteCertificateImage from '../assets/deloitte-cyber-certificate.webp';
import ibmPythonCertificateImage from '../assets/ibm-python-certificate.webp';
import profilePhoto from '../assets/profile.webp';
import proposalIntelligenceImage from '../assets/proposal-intelligence.webp';
import sqlCertificateImage from '../assets/sql-certificate.webp';
import netflixImage from '../assets/netflix-recommendation.webp';
import walmartSalesImage from '../assets/walmart-sales-analysis.webp';
import renovationTrackerImage from '../assets/home-renovation-tracker.webp';
import smartAgriTrackImage from '../assets/smart-agri-track.webp';

/**
 * ALL CONTENT OF THE PORTFOLIO LIVES HERE.
 * Edit this file to update text, links, projects and certifications.
 * Fields marked PLACEHOLDER have no verified data yet.
 */

export const profile = {
  firstName: 'Saritha',
  fullName: 'Saritha Tammineni',
  logo: '<Saritha.dev />',
  title: 'Aspiring Full Stack Developer',
  location: 'Hyderabad, Telangana, India',
  email: 'tamminenisarithachowdary@gmail.com',
  phone: '+91 93929 84202',
  // Put the PDF in the public folder with this exact file name.
  resume: '/Tammineni_Saritha_Resume.pdf',
  profileImage: profilePhoto,
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Sarithatammineni', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tammineni-saritha', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:tamminenisarithachowdary@gmail.com', icon: 'mail' },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  greeting: "Hi, I'm Saritha Tammineni.",
  headline: 'Building Digital Experiences, One Line of Code at a Time.',
  support:
    'An aspiring Full Stack Developer passionate about transforming ideas into interactive, scalable, and user-friendly web applications.',
  roles: [
    'Full Stack Developer',
    'Problem Solver',
    'Frontend Enthusiast',
    'Backend Developer',
    'Lifelong Learner',
  ],
  primaryCta: { label: 'Explore My Work', href: '#projects' },
  secondaryCta: { label: "Let's Connect", href: '#contact' },
  marquee: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Python', 'Java', 'Tailwind CSS', 'Supabase', 'Git', 'REST APIs'],
};

export const about = {
  paragraphs: [
    "I'm a B.Tech student specializing in Computer Science and Engineering (AI & ML), with a strong interest in Full Stack Development and problem-solving.",
    'I enjoy building modern web applications, exploring new technologies, and turning complex ideas into practical solutions. My development journey involves working across frontend and backend technologies, understanding databases, and creating responsive applications that solve real-world problems.',
    'Beyond coding, I enjoy learning continuously, taking leadership initiatives, collaborating with teams, and challenging myself to become a better developer.',
  ],
  // All numbers below come from verified information only.
  stats: [
    { value: 9.1, suffix: '/10', label: 'Current CGPA', decimals: 1 },
    { value: 5, suffix: '', label: 'Featured projects', decimals: 0 },
    { value: 34, suffix: '', label: 'Technologies listed', decimals: 0 },
    { value: 4, suffix: '', label: 'Certifications', decimals: 0 },
  ],
  traits: ['Full Stack Development', 'Problem Solving', 'Team Collaboration', 'Continuous Learning'],
};

export const education = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
    institution: 'Malla Reddy College of Engineering and Technology, Hyderabad',
    duration: 'August 2024 — May 2028',
    score: 'CGPA: 9.1 / 10',
    details:
      'Active coursework in Data Structures and Algorithms, Database Management Systems, Operating Systems, Object-Oriented Programming and Web Development.',
    current: true,
  },
  {
    degree: 'Minor Degree in Artificial Intelligence & Data Science',
    field: 'Microsoft Training Programme',
    institution: 'Intellipaat, Remote',
    duration: 'July 2025 — Present',
    score: 'In progress',
    details:
      'Additional training in artificial intelligence and data science, studied alongside the B.Tech degree.',
    current: true,
  },
  {
    degree: 'Intermediate (Higher Secondary Education)',
    field: 'Mathematics, Physics and Chemistry',
    institution: 'Sri Chaitanya Junior College, Vijayawada',
    duration: '2022 — 2024',
    score: 'Score: 96.2%',
    details: 'Built a strong foundation in analytical thinking and structured problem solving.',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    field: 'General Studies',
    institution: 'Harshita English Medium High School, Tadikalapudi',
    duration: 'Completed 2022',
    score: 'Score: 95.1%',
    details: 'Completed secondary education with an emphasis on academic consistency and curiosity.',
  },
];

export const educationNote = {
  title: 'Academic achievements',
  items: ['Maintain a CGPA of 9.1 / 10 in the B.Tech CSE (AI & ML) programme.'],
};

export const skillGroups = [
  {
    title: 'Frontend Development',
    hint: 'Interfaces and interaction',
    icon: 'layout',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend Development',
    hint: 'APIs and server logic',
    icon: 'server',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
  },
  {
    title: 'Programming Languages',
    hint: 'Problem-solving toolkit',
    icon: 'code',
    skills: ['Python', 'Java', 'C', 'C++'],
  },
  {
    title: 'Databases',
    hint: 'Data modelling and queries',
    icon: 'database',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQL'],
  },
  {
    title: 'Developer Tools',
    hint: 'Daily workflow',
    icon: 'wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'GitHub Copilot', 'Cursor'],
  },
  {
    title: 'Core Concepts',
    hint: 'Engineering fundamentals',
    icon: 'cpu',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Database Design',
      'API Integration',
      'Debugging',
      'Responsive Web Design',
      'Problem-Solving',
    ],
  },
  {
    title: 'Cloud and Deployment',
    hint: 'Shipping to the web',
    icon: 'cloud',
    skills: ['Supabase', 'Google Cloud Platform (GCP)', 'Vercel', 'Render'],
  },
];

// Each point comes from the internship or a project in this portfolio.
// There are no ratings, only work that can be checked.
export const softSkills = [
  {
    title: 'I finish the whole feature',
    icon: 'ownership',
    example:
      'At SoLe.Ai I built full-stack features end to end: React frontend, Express backend and database.',
    source: 'SoLe.Ai internship',
  },
  {
    title: 'I test and check my work',
    icon: 'debug',
    example:
      'I debugged REST APIs with Node.js and Express.js. For the Walmart project I checked the forecast with MAE, RMSE and MAPE.',
    source: 'SoLe.Ai internship · Walmart project',
  },
  {
    title: 'I work in a team',
    icon: 'team',
    example:
      'I worked in an agile team at SoLe.Ai and used GitHub Copilot and Cursor to speed up delivery and keep code quality high.',
    source: 'SoLe.Ai internship',
  },
  {
    title: 'I make hard things simple',
    icon: 'clarity',
    example:
      'Smart Agri Track reads soil, rainfall, water and crop history to suggest crops. RenovateIQ keeps tasks, budgets and progress in one place.',
    source: 'Smart Agri Track · RenovateIQ',
  },
];

export const projects = [
  {
    title: 'RenovateIQ — Home Improvement Tracker',
    tag: 'Full Stack · Productivity',
    year: '2025',
    description:
      'A web application that simplifies home renovation management. Users organise renovation projects, monitor progress, manage tasks, track budgets and keep project updates in one place.',
    features: [
      'User authentication using Supabase',
      'Project and task management',
      'Budget and expense tracking',
      'Progress monitoring',
      'Priority-based task organisation',
      'Progress photo management',
    ],
    stack: ['React.js', 'Tailwind CSS', 'Supabase'],
    image: renovationTrackerImage,
    // Verified demo video from your previous portfolio.
    demo: 'https://drive.google.com/file/d/1cT98H_fd7u1kid1omDtrn3jVv8RUd7-L/view?usp=sharing',
    repo: 'https://github.com/Sarithatammineni/Home_Renovation_tracker',
    featured: true,
  },
  {
    title: 'Smart Agri Track',
    tag: 'Frontend · AgriTech',
    year: '2025',
    description:
      'An agricultural advisory solution that helps farmers choose crops with soil conditions, rainfall, water availability, soil pH and previous crop history.',
    features: [
      'AI-based crop recommendations',
      'Soil and environmental input analysis',
      'Alternative crop suggestions',
      'Short-term and long-term crop recommendations',
      'Agricultural advisory chatbot',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'AI recommendation concepts'],
    image: smartAgriTrackImage,
    demo: 'https://drive.google.com/file/d/1OPHp2LHIvogPkWMWXvaHEVzuxxc3x4XG/view?usp=sharing',
    repo: 'https://github.com/Sarithatammineni/Smart-Agri-Track',
    featured: true,
  },
  {
    title: 'Proposal Intelligence System',
    tag: 'Full Stack · AI Assistance',
    year: '2025',
    description:
      'An intelligent proposal management platform that improves the proposal review process through structured information analysis and AI-powered assistance.',
    features: [
      'Proposal interpretation',
      'Automated question generation',
      'Proposal review dashboard',
      'Analytics dashboard',
      'Faculty and opportunity management',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    image: proposalIntelligenceImage,
    // The poster is almost square, so it is shown whole inside the standard frame.
    demo: '',
    repo: 'https://github.com/tabishachouhan/PROPOSAL-INTELLIGENCE-SYSTEM-V2',
    featured: true,
  },
  {
    title: 'Walmart Sales Analysis and Time Series Forecasting',
    tag: 'Data Analytics · Forecasting',
    year: '2026',
    description:
      'A data analytics project that analyses Walmart sales data, identifies patterns and forecasts future sales.',
    features: [
      'Exploratory Data Analysis',
      'Sales trend visualisation',
      'ARIMA-based time series forecasting',
      'Five-store analysis',
      '12-week sales forecasting',
      'Model evaluation using MAE, RMSE and MAPE',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Statistical Analysis'],
    image: walmartSalesImage,
    demo: '',
    repo: '',
    featured: false,
  },
  {
    title: 'Netflix Movie Recommendation System',
    tag: 'Machine Learning · Recommenders',
    year: '2025',
    description:
      'A recommendation system that suggests personalised movies using collaborative filtering techniques.',
    features: [
      'Collaborative filtering',
      'Singular Value Decomposition (SVD)',
      'Personalised movie recommendations',
      'Model evaluation',
      'Cross-validation',
    ],
    stack: ['Python', 'Machine Learning', 'SVD'],
    image: netflixImage,
    demo: '',
    repo: '',
    featured: false,
  },
];

export const experience = [
  {
    role: 'Full Stack Developer Intern',
    org: 'SoLe.Ai · Remote, Hyderabad',
    period: 'May 2025 — September 2026',
    kind: 'Work',
    points: [
      'Built and debugged REST APIs with Node.js and Express.js, following clean architecture and code-quality practices.',
      'Delivered full-stack features end to end from the React frontend to the Express backend and the database.',
      'Worked in an agile team and used GitHub Copilot and Cursor to speed up delivery and improve code quality.',
    ],
  },
  {
    role: 'Aspire Leaders Program',
    org: 'Aspire Institute',
    period: 'November 2026',
    kind: 'Programme',
    points: [
      'Selected participant in the Aspire Leaders Program for leadership and professional development.',
      'Completed modules on leadership, communication and career readiness.',
    ],
  },
  {
    role: 'Technical Workshops and Learning Initiatives',
    org: 'College and external communities',
    period: 'Ongoing',
    kind: 'Learning',
    points: [
      'Participate in technical workshops, webinars and learning initiatives.',
      'Apply new skills to practical projects across web development, data and machine learning.',
      'Continue learning through certifications and hands-on building.',
    ],
  },
];

export const certifications = [
  {
    title: 'Aspire Leaders Program',
    issuer: 'Aspire Institute',
    date: 'December 2026',
    image: aspireCertificateImage,
    link: '',
  },
  {
    title: 'SQL Certification',
    issuer: 'Intellipaat',
    date: 'September 2025',
    image: sqlCertificateImage,
    link: '',
  },
  {
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte (via Forage)',
    date: 'June 2025',
    image: deloitteCertificateImage,
    link: '',
  },
  {
    title: 'Python 101 for Data Science',
    issuer: 'IBM (Cognitive Class)',
    date: 'February 2025',
    image: ibmPythonCertificateImage,
    link: '',
  },
];

export const contact = {
  headline: "Have an Idea? Let's Build Something Great Together.",
  support:
    "I'm always interested in connecting with developers, exploring opportunities, collaborating on innovative projects, and learning from new experiences.",
  // Optional: paste a Formspree/Web3Forms endpoint here to receive messages by email.
  // Leave empty to use the email-app fallback.
  endpoint: '',
};
