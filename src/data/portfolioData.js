export const PROFILE = {
  name: 'Emmanuel Yahi',
  handle: 'ELDERUSR',
  title: 'Backend Developer (Node.js · NestJS · TypeScript)',
  roles: [
    'Backend Developer',
    'NestJS & TypeScript Architect',
    'SOC Analyst Trainee',
    'Computer Engineer (B.Sc.)',
  ],
  location: 'Maiduguri, Borno State, Nigeria',
  phone: '+234 907 529 9931',
  email: 'yahiemma@outlook.com',
  github: 'https://github.com/Elderusr',
  githubLabel: 'github.com/Elderusr',
  linkedin: 'https://linkedin.com/in/emmanuel-yahi-bab1ba38b',
  linkedinLabel: 'linkedin.com/in/emmanuel-yahi-bab1ba38b',
  cvUrl: '/emmanuel-CV.pdf',
  cvFilename: 'Emmanuel_Yahi_CV.pdf',
  status: 'NYSC READY // OPEN TO DEV, IT & SOC ROLES',
  summary:
    'Backend Engineer building secure, production-ready APIs and operational tools with Node.js, TypeScript, and PostgreSQL. Driven by clean architecture, defensive security, and shipping software that works reliably in real-world environments.',
};

export const MENU_SECTIONS = [
  { id: 'hero', code: '01', label: 'Overview', subtitle: 'Operator Profile' },
  { id: 'experience', code: '02', label: 'Experience', subtitle: 'Work History' },
  { id: 'projects', code: '03', label: 'Projects', subtitle: 'Deployed Work' },
  { id: 'skills', code: '04', label: 'Skills', subtitle: 'Tech & SOC Stack' },
  { id: 'credentials', code: '05', label: 'Credentials', subtitle: 'Edu & Certs' },
  { id: 'contact', code: '06', label: 'Contact', subtitle: 'Connect & CV' },
];

export const EXPERIENCES = [
  {
    id: 'zurfi-mining',
    code: 'OP-01',
    status: 'COMPLETED',
    title: 'Logistics Manager',
    company: 'Zurfi Mining Limited',
    location: 'Bauchi, Nigeria',
    period: 'January 2026 – July 2026',
    impactMetric: '1,000+ Tons/Mo · 8 States · 80 Vehicles',
    highlights: [
      'Coordinated 1,000+ tons of materials per month across 8 states, supporting higher production.',
      'Managed 12+ dispatch officers and 80 vehicles, keeping reported incidents to one.',
    ],
  },
  {
    id: 'transcorp-hilton',
    code: 'OP-02',
    status: 'COMPLETED',
    title: 'Tech Support',
    company: 'Transcorp Hilton',
    location: 'Abuja, Nigeria',
    period: 'July 2024 – January 2025',
    impactMetric: '20+ Issues/Wk · 90% CSAT',
    highlights: [
      'Resolved 20+ hardware, software and network issues per week by phone and on site, keeping downtime to a minimum.',
      'Delivered prompt, empathetic customer support, achieving a 90% customer satisfaction rate.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'ts-academy',
    badge: 'SEC-CERT',
    title: 'Cybersecurity Programme',
    issuer: 'TS Academy',
    date: 'January 2026',
    description:
      'Hands-on SIEM and SOC analysis training using Wazuh, Wireshark, Metasploit and MITRE ATT&CK.',
    tags: ['Wazuh SIEM', 'Wireshark', 'Metasploit', 'MITRE ATT&CK', 'SOC Analysis'],
  },
  {
    id: 'hng-13',
    badge: 'FINALIST',
    title: 'HNGi13 Finalist (Backend Track)',
    issuer: 'HNG Internship',
    date: 'October 2025',
    description:
      'Built production-grade APIs & AI agents in an agile cohort under strict sprint deadlines.',
    tags: ['Backend Track', 'Production APIs', 'AI Agents', 'Agile'],
  },
];

export const EDUCATION = [
  {
    school: 'University of Maiduguri',
    location: 'Maiduguri, Borno State, Nigeria',
    degree: 'B.Sc. in Computer Engineering (Second Class Upper)',
    status: 'GRADUATED',
  },
];

export const PROJECTS = [
  {
    id: 'walletease',
    title: 'WalletEase – Digital Wallet Service',
    category: 'Backend & FinTech',
    featured: true,
    repo: 'https://github.com/Elderusr/stage8-wallet-service',
    description:
      'Engineered a secure digital wallet API with Google OAuth, Paystack deposits, and ACID-compliant transfers using pessimistic locking.',
    tags: ['NestJS', 'TypeScript', 'PostgreSQL', 'Paystack', 'Google OAuth'],
    highlights: [
      'Google OAuth authentication and secure token lifecycle',
      'Paystack deposit integration with verified transaction callbacks',
      'ACID-compliant peer-to-peer transfers using PostgreSQL pessimistic locking',
      'Concurrency-safe ledger accounting and strict input validation',
    ],
  },
  {
    id: 'devils-advocate',
    title: 'Devils Advocate',
    category: 'Backend & AI',
    featured: false,
    repo: 'https://github.com/Elderusr/HNG-stage3',
    description:
      'An AI Agent built during HNGi13 to critically analyze business ideas, new features, and strategic plans, identifying potential risks before implementation.',
    tags: ['Node.js', 'Mastra Framework', 'AI/LLM Integration'],
    highlights: [
      'Multidimensional criticism and risk analysis engine',
      'Integrated competitor research capabilities',
      'Performance scoring and evaluation metrics',
      'Structured reports highlighting risks and flawed assumptions',
    ],
  },
  {
    id: 'global-insight-api',
    title: 'Global Insight API',
    category: 'Backend & AI',
    featured: false,
    repo: 'https://github.com/Elderusr/HNG-stage-2',
    description:
      'A dynamic country data platform designed to manage and serve comprehensive global information through a robust backend architecture.',
    tags: ['Node.js', 'Express', 'MySQL', 'Sequelize'],
    highlights: [
      'Dynamic data fetching with intelligent caching strategies',
      'RESTful endpoints with comprehensive documentation',
      'On-demand data refresh and visual data summaries',
      'Robust error handling and input validation',
    ],
  },
  {
    id: 'upload-service',
    title: 'Upload Service',
    category: 'Backend & AI',
    featured: false,
    repo: 'https://github.com/Elderusr/stage7-upload-service',
    description:
      'A file upload service with support for multiple file types, strict validation, and secure storage handling.',
    tags: ['Node.js', 'Express', 'File Upload', 'Validation'],
    highlights: [
      'Multi-format file upload support',
      'File type and size validation',
      'Secure storage and retrieval pipeline',
      'Error handling and status reporting',
    ],
  },
  {
    id: 'open-school-portal',
    title: 'Open School Portal (SchoolBase)',
    category: 'Frontend & Web',
    featured: false,
    role: 'Contributor',
    repo: 'https://github.com/hngprojects/open-school-portal-FE',
    liveUrl: 'https://schoolbase.africa/',
    description:
      'Contributed to the frontend portal for SchoolBase, an open school management system providing dedicated interfaces for students, teachers, and administrators.',
    tags: ['React', 'Frontend', 'School Management', 'Contributor'],
    highlights: [
      'Contributed to role-based access interfaces for school workflows',
      'Responsive design across desktop and mobile viewports',
      'Integration with backend APIs and live production deployment',
      'User-friendly navigation and modular component layouts',
    ],
  },
  {
    id: 'travel-blog',
    title: 'Travel Blog',
    category: 'Frontend & Web',
    featured: false,
    repo: 'https://github.com/Elderusr/travel-blog',
    description:
      'A travel blog platform for sharing travel experiences, destinations, and stories with a clean, engaging layout.',
    tags: ['Web', 'Blog', 'Content'],
    highlights: [
      'Clean article layout and typography',
      'Responsive design for mobile and desktop',
      'Categorized content organization',
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'backend',
    title: 'Backend & Databases',
    badge: 'CORE ENGINE',
    skills: [
      { name: 'Node.js', level: 92 },
      { name: 'NestJS', level: 88 },
      { name: 'TypeScript', level: 86 },
      { name: 'Express', level: 88 },
      { name: 'JavaScript', level: 92 },
      { name: 'REST APIs', level: 90 },
      { name: 'PostgreSQL', level: 84 },
      { name: 'MySQL', level: 80 },
      { name: 'Redis', level: 76 },
    ],
  },
  {
    id: 'security',
    title: 'IT & Security (SOC)',
    badge: 'DEFENSE GRID',
    skills: [
      { name: 'SIEM (Wazuh)', level: 78 },
      { name: 'SOC Analysis', level: 76 },
      { name: 'Wireshark', level: 74 },
      { name: 'Metasploit', level: 70 },
      { name: 'MITRE ATT&CK', level: 75 },
      { name: 'Vulnerability Assessment', level: 76 },
      { name: 'IT Networking', level: 82 },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & Styling',
    badge: 'HUD LAYER',
    skills: [
      { name: 'React', level: 80 },
      { name: 'Next.js', level: 74 },
      { name: 'Tailwind CSS', level: 82 },
      { name: 'HTML5', level: 88 },
      { name: 'CSS3', level: 82 },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps, Ops & Languages',
    badge: 'FIELD OPS',
    skills: [
      { name: 'Docker', level: 72 },
      { name: 'Git & GitHub', level: 86 },
      { name: 'Paystack API', level: 84 },
      { name: 'English (Fluent)', level: 98 },
      { name: 'Hausa (Fluent)', level: 98 },
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    label: 'Tons / Mo Coordinated',
    target: 1000,
    suffix: '+',
    detail: 'Zurfi Mining Ops',
  },
  {
    label: 'Vehicles Managed',
    target: 80,
    suffix: '',
    detail: '12+ Dispatch Officers',
  },
  {
    label: 'Client CSAT Rate',
    target: 90,
    suffix: '%',
    detail: 'Transcorp Hilton',
  },
  {
    label: 'Deployed Projects',
    target: 6,
    suffix: '+',
    detail: 'APIs, AI & Full-Stack',
  },
];
