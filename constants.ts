import { Project, ProductionProject, SkillCategory, SocialLink, NavItem, ExperienceItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Production', href: '#production' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  name: "Manas Borisagar",
  roles: ["Full Stack Developer", "Problem Solver", "Tech Enthusiast"],
  subtitle: "Translating complex problems into elegant, efficient code."
};

export const ABOUT_TEXT = [
  "As a detail-oriented B.Tech Computer Science student, I am deeply passionate about the entire spectrum of web development. I am driven by the challenge of translating complex problems into elegant, efficient code and creating digital experiences that are both intuitive and performant.",
  "My foundation in data structures and algorithms fuels my logical approach to building robust backend systems, while my keen eye for design guides me in crafting engaging user interfaces.",
  "I am a proactive learner, constantly exploring new technologies to stay at the forefront of the industry. I am currently seeking opportunities—such as internships or collaborative projects—where I can contribute my skills, learn from experienced mentors, and help build innovative solutions that make a real-world impact."
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML5", iconClass: "fab fa-html5" },
      { name: "CSS3", iconClass: "fab fa-css3-alt" },
      { name: "JavaScript", iconClass: "fab fa-js-square" },
      { name: "React", iconClass: "fab fa-react" },
      { name: "Next.js", iconClass: "fas fa-arrow-right" },
      { name: "Bootstrap", iconClass: "fab fa-bootstrap" },
    ]
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", iconClass: "fab fa-node-js" },
      { name: "Express.js", iconClass: "fas fa-server" },
      { name: "NestJS", iconClass: "fas fa-cat" },
    ]
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", iconClass: "fas fa-database" },
      { name: "SQL", iconClass: "fas fa-table" },
    ]
  },
  {
    title: "Languages",
    skills: [
      { name: "Java", iconClass: "fab fa-java" },
      { name: "Python", iconClass: "fab fa-python" },
      // { name: "C", iconClass: "fas fa-programming" },
    ]
  },
  {
    title: "Tools & Concepts",
    skills: [
      { name: "Git & GitHub", iconClass: "fab fa-git-alt" },
      { name: "REST APIs", iconClass: "fas fa-route" },
      { name: "Data Structures", iconClass: "fas fa-project-diagram" },
      { name: "Algorithms", iconClass: "fas fa-sitemap" },
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Teaching Assistant - Web Designing Batch 2025",
    company: "Darshan University",
    duration: "Dec 2025 - Apr 2026",
    location: "Rajkot, Gujarat",
    description: "Served as a Teaching Assistant for Semester 2 students in the Web Designing Batch 2025 course. Instructed and guided students through fundamental and advanced concepts of HTML, CSS, and Bootstrap. Facilitated hands-on practical labs, resolved academic queries, and helped students craft responsive, accessible, and highly aesthetic user interfaces.",
    skills: ["Web Design", "HTML", "CSS", "Bootstrap", "Mentorship", "UI/UX"]
  },
  {
    role: "Teaching Assistant - Web Designing Batch - 2026",
    company: "Darshan University",
    duration: "Jul 2026 - Dec 2026",
    location: "Rajkot, Gujarat",
    description: "Serving as a Teaching Assistant for Semester 1 students in the Web Designing Batch 2026 course. Guiding first-semester students through foundational HTML, CSS, Tailwind CSS, and Bootstrap principles. Facilitating hands-on practical labs, debugging layouts, and helping students build clean, responsive, and accessible web interfaces.",
    skills: ["Web Design", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "Mentorship", "UI/UX"]
  }
];

export const PRODUCTION_PROJECTS: ProductionProject[] = [
  {
    id: 'zorko-somu-cafe',
    title: 'Zorko Somu Cafe',
    tagline: 'Smart Canteen Ordering & Kitchen Queue Management System',
    institution: 'Darshan University Canteen',
    location: 'Rajkot, Gujarat',
    platform: 'web',
    description: 'A full-scale smart canteen ordering web platform deployed and running live at Darshan University Canteen. Engineered to eliminate physical counter queues, streamline peak-hour rushes, and empower students and faculty with real-time digital menus, seamless item customization, and swift order fulfillment tracking.',
    highlights: [
      'Live in active daily production across Darshan University canteen campus',
      'Digital menu browsing with instant category filtering & real-time pricing',
      'Eliminates queue wait times with efficient order flow & ticket management',
      'Optimized mobile-first interface for rapid student and faculty ordering'
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js / Express', 'Real-time State'],
    domain: 'zorko-somu.cafe',
    liveUrl: 'https://zorko-somu.cafe',
    image: '/projects/zorko-somu.webp',
    stats: [
      { label: 'Environment', value: 'Darshan Univ. Canteen' },
      { label: 'Status', value: 'Live in Production' },
      { label: 'Impact', value: 'Zero-Queue Ordering' }
    ]
  },
  {
    id: 'typing-speed-test-app',
    title: 'Typing Speed Test App',
    tagline: 'High-Precision Typing Assessment & Speed Diagnostics Platform',
    institution: 'Darshan University ASWDC CELL',
    location: 'Rajkot, Gujarat',
    platform: 'web',
    description: 'A high-performance typing diagnostics and speed evaluation application built in association with Darshan University ASWDC Cell (Apps, Software & Website Development Center). Delivers millisecond-accurate keystroke tracking, instantaneous WPM / CPM calculation, error telemetry, and adaptive practice modes for university students and global users.',
    highlights: [
      'Developed with Darshan University ASWDC (Apps, Software & Website Development Center)',
      'Real-time Words Per Minute (WPM), Accuracy percentage, and Keystroke telemetry',
      'Dynamic difficulty modes, custom test durations, and instant error visualization',
      'High-speed stateless engine ensuring zero input latency and optimal Core Web Vitals'
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Performance Diagnostics', 'ASWDC Engine'],
    domain: 'typingspeedtestapp.com',
    liveUrl: 'https://typingspeedtestapp.com',
    image: '/projects/typing-speed.webp',
    stats: [
      { label: 'Collaboration', value: 'ASWDC Cell' },
      { label: 'Status', value: 'Live in Production' },
      { label: 'Latency', value: 'Sub-millisecond Tracking' }
    ]
  },
  {
    id: 'graphverse',
    title: 'GraphVerse',
    tagline: 'Interactive Graph Theory & Tactile Algorithm Visualizer',
    institution: 'Academic & Research Platform',
    location: 'Rajkot, Gujarat',
    platform: 'web',
    description: 'An interactive graph theory learning environment where students and researchers build undirected, directed, and bipartite graphs on a tactile digital canvas and step frame-by-frame through BFS, Dijkstra, and spectral graph concepts.',
    highlights: [
      'Drag-and-drop vertex & edge workspace with live |V| and |E| metrics',
      'Step-by-step algorithm visualizer & integrated code visualizer',
      '45 in-depth topics spanning planar graphs to NP-complete cycles',
      'Personal mastery dashboard tracking progress across 5 core modules'
    ],
    tech: ['React', 'TypeScript', 'Interactive Canvas', 'Graph Algorithms', 'Tailwind CSS'],
    domain: 'graphverse.app',
    liveUrl: 'https://github.com/Manas-Borisagar',
    image: '/projects/graphverse.webp',
    stats: [
      { label: 'Curriculum', value: '45 Deep Topics' },
      { label: 'Engine', value: 'Tactile Graph Canvas' },
      { label: 'Status', value: 'Production Release' }
    ]
  },
  {
    id: 'placement-prep-app',
    title: 'Placement Preparation App',
    tagline: 'Mobile Aptitude, Coding & Interview Readiness Companion',
    institution: 'Campus Career & Aptitude Suite',
    location: 'Rajkot, Gujarat',
    platform: 'mobile',
    description: 'A dedicated mobile learning platform designed to help students master quantitative aptitude, logical reasoning, and technical placement concepts through curated video modules, topic drills, and timed mock assessments.',
    highlights: [
      'Structured chapter-by-chapter video lessons & study tracks',
      'Curated aptitude question banks and timed mock tests',
      'Distraction-free mobile UX tailored for daily placement practice',
      'Instant progress indicators and topic mastery tracking'
    ],
    tech: ['Mobile App', 'Interactive Assessments', 'Curated Modules', 'Clean UI'],
    domain: 'Placement Prep Mobile',
    liveUrl: 'https://github.com/Manas-Borisagar',
    image: '/projects/placement-prep.webp',
    stats: [
      { label: 'Platform', value: 'iOS & Android UI' },
      { label: 'Focus', value: 'Aptitude & Mock Tests' },
      { label: 'Status', value: 'Production Mobile' }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Smart Attendance Tracker',
    tagline: 'Deep-learning optical hand-tracking & rapid classroom roll-call',
    category: 'React & UI',
    platform: 'web',
    description: 'An intelligent classroom attendance system adopted by Darshan University professors to eliminate manual roll-call overhead. Uses deep-learning optical hand tracking to sense raised hands automatically alongside live session timers, instant absent-roll copying, and WhatsApp reporting.',
    tech: ['ReactJS', 'Tailwind CSS', 'Deep Learning Optics', 'Hand Tracking'],
    highlights: ['Deep-learning optical sensing automatically detects raised hands in class', 'Actively used by Darshan University professors to save lecture roll-call time', 'One-click Copy Absent, live attendance rate & WhatsApp summary sharing'],
    image: '/projects/smart-attendance.webp',
    liveLink: 'https://du-attendance.pages.dev/',
    sourceLink: 'https://github.com/Manas-Borisagar'
  },
  {
    id: 2,
    title: 'MG Microns Website',
    tagline: 'Interactive 3D industrial showcase with Three.js',
    category: 'Mobile & 3D',
    platform: 'web',
    description: 'A professional, responsive corporate website built for MG Microns. Features high-contrast editorial typography, Three.js 3D elements, product catalogs, and global supply chain storytelling.',
    tech: ['ReactJS', 'Tailwind CSS', 'ThreeJS'],
    highlights: ['Custom Three.js 3D visual elements', 'High-contrast enterprise product storytelling', 'Optimized static edge delivery'],
    image: '/projects/mg-microns.webp',
    liveLink: 'https://mgmicrons.com',
    sourceLink: 'https://github.com/Manas-Borisagar'
  },
  {
    id: 3,
    title: 'DriveNox',
    tagline: 'Full-stack carpooling & shared ride booking engine',
    category: 'Full Stack & DB',
    platform: 'web',
    description: 'A full-stack car pooling web application designed to connect drivers and passengers for shared intercity rides. Includes secure user authentication, ride creation, route search, and seat booking.',
    tech: ['ReactJS', 'Tailwind CSS', 'Auth & Rides'],
    highlights: ['Authenticated driver & passenger workflows', 'Route search, ride creation & seat booking', 'Clean commuter-focused booking UX'],
    image: '/projects/drivenox.webp',
    liveLink: 'https://drivenox.netlify.app/',
    sourceLink: 'https://github.com/Manas-Borisagar'
  },
  {
    id: 4,
    title: 'Apartment Management System',
    tagline: 'Community operations, visitor logs & maintenance portal',
    category: 'Full Stack & DB',
    platform: 'web',
    description: 'A comprehensive apartment management platform (Sahyog) for residents and administrators. Features maintenance requests, announcements, visitor management, and community engagement tools.',
    tech: ['ReactJS', 'Tailwind CSS', 'Supabase'],
    highlights: ['Role-aware resident & admin workflows', 'Supabase-backed real-time records & visitor logs', 'Maintenance ticketing & community notices'],
    image: '/projects/sahyog.webp',
    liveLink: 'https://sahyog.pages.dev',
    sourceLink: 'https://github.com/Manas-Borisagar'
  },
  {
    id: 5,
    title: 'Bandhan Connect',
    tagline: 'Curated mobile matrimony & verified profile discovery app',
    category: 'Mobile & 3D',
    platform: 'mobile',
    description: 'A modern mobile matrimony application featuring verified member profiles, gender & city filtering, real-time match shortlisting, alerts, and clean native navigation.',
    tech: ['Mobile UI', 'Match Filtering', 'Real-time Alerts'],
    highlights: ['Instant search by name, city, and profile filters', 'Shortlist matches & dedicated alerts feed', 'Warm editorial mobile card hierarchy'],
    image: '/projects/bandhan-connect.webp',
    liveLink: 'https://github.com/Manas-Borisagar',
    sourceLink: 'https://github.com/Manas-Borisagar'
  },
  {
    id: 6,
    title: 'Expense Management System',
    tagline: 'Personal & team financial clarity with category analytics',
    category: 'Full Stack & DB',
    platform: 'web',
    description: 'A sleek dark-mode expense tracking and financial analytics application. Track income, categorize expenses with interactive donut charts, monitor balances across people and projects, and review transactions.',
    tech: ['ReactJS', 'Tailwind CSS', 'Data Viz'],
    highlights: ['Interactive category breakdown donut visualization', 'Multi-project & people-wise balance tracking', 'Recent transaction ledger with instant filtering'],
    image: '/projects/expense-mgmt.webp',
    liveLink: 'https://expense-mgmt-manas.pages.dev/',
    sourceLink: 'https://github.com/Manas-Borisagar'
  },
  {
    id: 7,
    title: 'Online Shopping Platform',
    tagline: 'Modern e-commerce storefront with fast product discovery',
    category: 'React & UI',
    platform: 'web',
    description: 'A responsive e-commerce storefront built for effortless browsing, search, and checkout. Features promotional banners, category carousels, ratings, and live cart state.',
    tech: ['ReactJS', 'Tailwind CSS', 'E-Commerce'],
    highlights: ['Dynamic product search & category filtering', 'Cart management & streamlined checkout flow', 'Responsive storefront product grid'],
    image: '/projects/online-shopping.webp',
    liveLink: 'https://fakestore-du.netlify.app/',
    sourceLink: 'https://github.com/Manas-Borisagar'
  },
  {
    id: 8,
    title: 'Bhagavad Gita',
    tagline: 'Structured digital reader with Verse of the Day & commentary',
    category: 'React & UI',
    platform: 'web',
    description: 'Designed and developed a serene web application dedicated to the Bhagavad Gita, presenting Sanskrit shlokas, translations, random verse discovery, and chapter-by-chapter commentary.',
    tech: ['ReactJS', 'Tailwind CSS', 'Typography'],
    highlights: ['Chapter-by-chapter structured verse navigation', 'Verse of the Day spotlight & Random Verse mode', 'Distraction-free accessible reading layout'],
    image: '/projects/bhagavad-gita.webp',
    liveLink: 'https://bhagavadgita-du.netlify.app/',
    sourceLink: 'https://github.com/Manas-Borisagar'
  },
  {
    id: 9,
    title: 'Incredible India',
    tagline: 'Editorial cultural, architecture & heritage showcase',
    category: 'Mobile & 3D',
    platform: 'web',
    description: 'A responsive cultural showcase celebrating India’s architecture, cuisine, landmarks, and heritage with crisp editorial typography and cross-device Bootstrap layout.',
    tech: ['HTML5', 'CSS3', 'Bootstrap'],
    highlights: ['Rich cultural showcase layout', 'Cross-device Bootstrap grid polish', 'Lightweight semantic HTML5 structure'],
    image: '/projects/incredible-india.webp',
    liveLink: 'https://increadible-india-du.netlify.app/',
    sourceLink: 'https://github.com/Manas-Borisagar'
  },
  {
    id: 10,
    title: 'Invoice Generator',
    tagline: 'Instant live billing preview with PDF & HTML export',
    category: 'React & UI',
    platform: 'web',
    description: 'A fast client-side invoice builder featuring real-time two-pane live document preview, UPI payment details, itemized INR billing, and instant PDF / HTML download.',
    tech: ['HTML5', 'CSS3', 'JS', 'Bootstrap'],
    highlights: ['Split-screen live invoice preview & editing', 'One-click PDF & HTML document export', 'Built-in UPI payment details & itemized totals'],
    image: '/projects/invoice-generator.webp',
    liveLink: 'https://invoice-manas.netlify.app/',
    sourceLink: 'https://github.com/Manas-Borisagar'
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com/Manas-Borisagar', iconClass: 'fab fa-github' },
  { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/manas-borisagar-202925321/', iconClass: 'fab fa-linkedin-in' },
  { platform: 'WhatsApp', url: 'https://wa.me/919998247729?text=Hi%20Manas,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!', iconClass: 'fab fa-whatsapp' },
];

export const CONTACT_CONFIG = {
  // EmailJS Service 1 - For receiving messages TO YOU
  emailjsMain: {
    serviceId: "service_rlookrc",
    contactTemplateId: "template_tj9sjyp",   // Contact form messages
    visitorTemplateId: "template_poaoruq",   // Visitor notifications
    publicKey: "MlIR5C2rJvABK6AUK",
  },
  // EmailJS Service 2 - For auto-reply TO USER
  emailjsAutoReply: {
    serviceId: "service_h94u2ix",
    templateId: "template_tpbdsdo",
    publicKey: "ymVOi5n4bucuzH82M",
  }
};