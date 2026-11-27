import {
  ABOUT_TEXT,
  EXPERIENCES,
  HERO_DATA,
  PRODUCTION_PROJECTS,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../constants';
import { sanitizeTextInput } from './security';

export interface TwinResponse {
  answer: string;
  highlights: string[];
  suggestedFollowUps: string[];
  source: 'local-engine' | 'gemini-proxy';
}

export interface FitAnalysisResult {
  score: number;
  verdict: string;
  matchedSkills: string[];
  growthAreas: string[];
  relevantProjects: Array<{
    title: string;
    reason: string;
    url: string;
    isProduction: boolean;
  }>;
  recruiterBrief: string;
}

interface KnowledgeEntry {
  keywords: string[];
  title: string;
  answer: string;
  highlights: string[];
  followUps: string[];
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    keywords: ['zorko', 'canteen', 'cafe', 'somu', 'queue', 'order', 'production'],
    title: 'Zorko Somu Cafe (Production)',
    answer:
      'Manas built and deployed Zorko Somu Cafe (zorko-somu.cafe), a live smart canteen ordering and kitchen queue management system actively running at Darshan University Canteen in Rajkot. It eliminates physical counter queues during peak campus rushes using React, TypeScript, Tailwind CSS, and a Node.js/Express real-time state workflow.',
    highlights: [
      'Live daily campus production at Darshan University Canteen',
      'Instant digital menu filtering, customization & order ticket tracking',
      'Mobile-first UX engineered for zero-queue rush-hour throughput',
    ],
    followUps: ['How does the Typing Speed App work?', 'Tell me about GraphVerse', 'What is Manas’s backend stack?'],
  },
  {
    keywords: ['typing', 'wpm', 'cpm', 'aswdc', 'speed', 'keystroke', 'latency'],
    title: 'Typing Speed Test App (ASWDC)',
    answer:
      'In association with Darshan University ASWDC Cell, Manas engineered typingspeedtestapp.com — a high-precision typing diagnostics platform. It uses a stateless, zero-input-latency engine to compute sub-millisecond keystroke telemetry, real-time WPM/CPM, accuracy percentages, and error visualization.',
    highlights: [
      'Built in association with Darshan University ASWDC Cell',
      'Sub-millisecond keystroke tracking with zero input lag',
      'Try the playable mini-version right inside the Production section!',
    ],
    followUps: ['Tell me about Zorko Somu Cafe', 'What is his frontend stack?', 'Is he open for internships?'],
  },
  {
    keywords: ['experience', 'teaching', 'assistant', 'darshan', 'ta', 'mentor', 'work'],
    title: 'Experience & Mentorship',
    answer:
      'Manas served as a Teaching Assistant at Darshan University for two consecutive batches: Web Designing Batch 2025 (Dec 2025 – Apr 2026, Semester 2 students) and Web Designing Batch - 2026 (Jul 2026 – Dec 2026, Semester 1 students), mentoring students in HTML, CSS, Tailwind CSS, Bootstrap, and responsive UI design.',
    highlights: [
      'Teaching Assistant — Web Designing Batch 2025 (Dec 2025 – Apr 2026, Sem 2)',
      'Teaching Assistant — Web Designing Batch - 2026 (Jul 2026 – Dec 2026, Sem 1 · Tailwind CSS)',
      'Strong DSA foundation in Java & Python alongside full-stack shipping',
    ],
    followUps: ['What is his tech stack?', 'How can I contact Manas?'],
  },
  {
    keywords: ['stack', 'skill', 'tech', 'react', 'node', 'nestjs', 'next', 'database', 'mongo', 'sql', 'threejs', 'supabase'],
    title: 'Technical Arsenal',
    answer:
      'Manas works across the full modern web stack: React, Next.js, TypeScript, Tailwind CSS, and Three.js on the frontend; Node.js, Express.js, NestJS, and REST APIs on the backend; MongoDB, SQL, and Supabase for data; plus Java and Python for Data Structures & Algorithms.',
    highlights: [
      'Frontend: React, Next.js, TypeScript, Tailwind CSS, Three.js',
      'Backend: Node.js, Express.js, NestJS, REST APIs',
      'Data & Core: MongoDB, SQL, Supabase, Java, Python, DSA',
    ],
    followUps: ['Which projects use Three.js or Supabase?', 'Analyze fit for a Full Stack role'],
  },
  {
    keywords: ['graph', 'graphverse', 'bfs', 'dijkstra', 'placement', 'aptitude', 'bandhan'],
    title: 'GraphVerse & Placement Prep',
    answer:
      'Alongside Zorko Somu Cafe and Typing Speed Test App, Manas built GraphVerse (an interactive tactile graph theory & algorithm canvas covering 45 topics) and the Placement Preparation App (a mobile aptitude & mock test companion), plus Bandhan Connect for mobile matrimony discovery.',
    highlights: [
      'GraphVerse: Interactive graph canvas with step-by-step BFS/Dijkstra visualizers',
      'Placement Preparation App: Mobile aptitude & technical interview readiness',
      'Bandhan Connect: Curated mobile matrimony & match filtering app',
    ],
    followUps: ['Try the GraphVerse sandbox in Production', 'What is Manas’s full stack?'],
  },
  {
    keywords: ['project', 'drivenox', 'sahyog', 'microns', 'attendance', 'expense', 'gita', 'invoice'],
    title: 'Featured Projects',
    answer:
      'Across 9 featured projects and 2 production systems, Manas has shipped DriveNox (carpooling platform), Sahyog (Supabase apartment management), MG Microns (3D Three.js corporate site), Smart Attendance Tracker, Expense Management System, and more.',
    highlights: [
      'DriveNox: Full-stack ride sharing & booking',
      'Sahyog: Resident & visitor management powered by Supabase',
      'MG Microns: Production web experience with Three.js visuals',
    ],
    followUps: ['Tell me about his production apps', 'How do I hire or contact him?'],
  },
  {
    keywords: ['hire', 'contact', 'intern', 'job', 'available', 'email', 'whatsapp', 'linkedin', 'rajkot', 'location'],
    title: 'Availability & Contact',
    answer:
      'Manas is a B.Tech Computer Science student based in Rajkot, Gujarat, actively open to Full-Stack / Frontend internships, engineering collaborations, and product builds. You can reach him directly via the Contact form, LinkedIn, GitHub, or WhatsApp.',
    highlights: [
      'Based in Rajkot, Gujarat (IST / UTC+5:30)',
      'Available for internships & high-impact engineering teams',
      'Fastest reach: Contact section or WhatsApp link in Hero',
    ],
    followUps: ['What makes Manas stand out?', 'Run a Job Description fit check'],
  },
];

/**
 * Queries the optional secure server proxy (/api/twin) if available,
 * and seamlessly falls back to the grounded local portfolio engine.
 */
export async function askPortfolioTwin(rawQuestion: string): Promise<TwinResponse> {
  const question = sanitizeTextInput(rawQuestion, 400);
  if (!question) {
    return {
      answer: 'Ask anything about Manas’s production systems, tech stack, projects, or experience.',
      highlights: ['Try: "How did you build Zorko Somu Cafe?"', 'Try: "What is your backend experience?"'],
      suggestedFollowUps: ['Tell me about Zorko Somu Cafe', 'What is his tech stack?', 'Is he open for internships?'],
      source: 'local-engine',
    };
  }

  // Attempt secure backend proxy when hosted with serverless functions
  try {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 3500);
    const res = await fetch('/api/twin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
      signal: controller.signal,
    });
    window.clearTimeout(timeout);

    if (res.ok) {
      const data: unknown = await res.json();
      if (
        typeof data === 'object' &&
        data !== null &&
        'answer' in data &&
        typeof (data as { answer: unknown }).answer === 'string'
      ) {
        const typed = data as { answer: string; highlights?: string[] };
        return {
          answer: sanitizeTextInput(typed.answer, 1200),
          highlights: Array.isArray(typed.highlights)
            ? typed.highlights.slice(0, 4).map((h) => sanitizeTextInput(String(h), 160))
            : [],
          suggestedFollowUps: ['Analyze a Job Description', 'Tell me about GraphVerse', 'How do I contact Manas?'],
          source: 'gemini-proxy',
        };
      }
    }
  } catch {
    // Expected on static hosts without /api/twin — fall back silently to local engine
  }

  const normalized = question.toLowerCase();
  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length > 5 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry) {
    return {
      answer: bestEntry.answer,
      highlights: bestEntry.highlights,
      suggestedFollowUps: bestEntry.followUps,
      source: 'local-engine',
    };
  }

  const allSkills = SKILL_CATEGORIES.flatMap((c) => c.skills.map((s) => s.name)).slice(0, 10).join(', ');
  return {
    answer: `${HERO_DATA.name} is a ${HERO_DATA.roles[0]} and B.Tech CS student (${EXPERIENCES[0].role} at ${EXPERIENCES[0].company}). ${ABOUT_TEXT[0]} Core technologies include ${allSkills}, with ${PRODUCTION_PROJECTS.length} live production deployments and ${PROJECTS.length} featured builds.`,
    highlights: [
      `${PRODUCTION_PROJECTS.length} production systems (Zorko Somu Cafe, Typing Speed Test App, GraphVerse & Placement Prep)`,
      `${EXPERIENCES[0].role} at ${EXPERIENCES[0].company}`,
      `${PROJECTS.length} featured web & mobile applications across React, TypeScript, Node & Supabase`,
    ],
    suggestedFollowUps: ['Tell me about Zorko Somu Cafe', 'What is his tech stack?', 'How can I hire him?'],
    source: 'local-engine',
  };
}

interface SkillSignal {
  label: string;
  patterns: string[];
  weight: number;
}

const PORTFOLIO_SKILL_SIGNALS: SkillSignal[] = [
  { label: 'React', patterns: ['react', 'reactjs', 'hooks', 'jsx'], weight: 14 },
  { label: 'TypeScript', patterns: ['typescript', 'ts', 'strict typing'], weight: 12 },
  { label: 'JavaScript', patterns: ['javascript', 'es6', 'js', 'dom'], weight: 10 },
  { label: 'Tailwind CSS', patterns: ['tailwind', 'css', 'responsive', 'ui', 'design system'], weight: 10 },
  { label: 'Next.js', patterns: ['next.js', 'nextjs', 'ssr', 'app router'], weight: 10 },
  { label: 'Node.js & Express', patterns: ['node', 'nodejs', 'express', 'backend', 'server'], weight: 12 },
  { label: 'NestJS', patterns: ['nestjs', 'nest', 'microservices'], weight: 8 },
  { label: 'REST APIs', patterns: ['rest', 'api', 'apis', 'http', 'integration'], weight: 10 },
  { label: 'MongoDB / SQL / Supabase', patterns: ['mongodb', 'mongo', 'sql', 'postgres', 'database', 'supabase'], weight: 10 },
  { label: 'Git & Collaboration', patterns: ['git', 'github', 'ci/cd', 'team', 'agile', 'mentor'], weight: 6 },
  { label: 'DSA / Java / Python', patterns: ['dsa', 'algorithm', 'data structure', 'java', 'python', 'problem solving'], weight: 8 },
  { label: 'Three.js / Motion', patterns: ['three', 'threejs', 'webgl', 'animation', 'framer'], weight: 6 },
];

const EXTERNAL_GAP_SIGNALS: Array<{ label: string; patterns: string[] }> = [
  { label: 'Docker / Kubernetes', patterns: ['kubernetes', 'k8s', 'docker', 'container'] },
  { label: 'AWS / Terraform', patterns: ['aws', 'terraform', 'cloudformation'] },
  { label: 'GraphQL', patterns: ['graphql', 'apollo'] },
  { label: 'React Native / Mobile', patterns: ['react native', 'ios', 'android', 'flutter'] },
];

/**
 * Evaluates a recruiter job description against Manas's verified portfolio data.
 */
export function analyzeJobFit(rawJd: string): FitAnalysisResult {
  const jd = sanitizeTextInput(rawJd, 3000).toLowerCase();
  if (jd.length < 15) {
    return {
      score: 0,
      verdict: 'Paste at least a few lines of a job description or pick a preset above.',
      matchedSkills: [],
      growthAreas: [],
      relevantProjects: [],
      recruiterBrief: '',
    };
  }

  const matchedSkills: string[] = [];
  let earnedWeight = 0;
  let relevantWeight = 0;

  for (const signal of PORTFOLIO_SKILL_SIGNALS) {
    const mentioned = signal.patterns.some((p) => jd.includes(p));
    if (mentioned) {
      relevantWeight += signal.weight;
      earnedWeight += signal.weight;
      matchedSkills.push(signal.label);
    }
  }

  const growthAreas: string[] = [];
  for (const gap of EXTERNAL_GAP_SIGNALS) {
    if (gap.patterns.some((p) => jd.includes(p))) {
      relevantWeight += 8;
      growthAreas.push(gap.label);
    }
  }

  // Baseline alignment for general software/web roles even when concise JDs omit specific libraries
  const rawScore =
    relevantWeight === 0
      ? 72
      : Math.round(Math.min(98, Math.max(52, (earnedWeight / Math.max(relevantWeight, 20)) * 96 + 6)));

  const relevantProjects: FitAnalysisResult['relevantProjects'] = [];

  if (jd.includes('node') || jd.includes('backend') || jd.includes('queue') || jd.includes('full') || jd.includes('express') || jd.includes('react')) {
    relevantProjects.push({
      title: PRODUCTION_PROJECTS[0].title,
      reason: 'Live campus canteen ordering & real-time queue system in daily production at Darshan University.',
      url: PRODUCTION_PROJECTS[0].liveUrl,
      isProduction: true,
    });
  }

  if (jd.includes('performance') || jd.includes('typescript') || jd.includes('react') || jd.includes('frontend') || jd.includes('latency') || jd.includes('ui')) {
    relevantProjects.push({
      title: PRODUCTION_PROJECTS[1].title,
      reason: 'Sub-millisecond keystroke telemetry & WPM diagnostics platform built with ASWDC Cell.',
      url: PRODUCTION_PROJECTS[1].liveUrl,
      isProduction: true,
    });
  }

  if (jd.includes('supabase') || jd.includes('sql') || jd.includes('database') || jd.includes('auth')) {
    relevantProjects.push({
      title: PROJECTS[3].title,
      reason: 'Resident, visitor & maintenance management platform backed by Supabase & React.',
      url: PROJECTS[3].liveLink,
      isProduction: false,
    });
  }

  if (jd.includes('three') || jd.includes('3d') || jd.includes('animation') || jd.includes('design')) {
    relevantProjects.push({
      title: PROJECTS[1].title,
      reason: 'Production corporate site incorporating Three.js 3D elements and high-polish UI.',
      url: PROJECTS[1].liveLink,
      isProduction: false,
    });
  }

  if (relevantProjects.length === 0) {
    relevantProjects.push({
      title: PRODUCTION_PROJECTS[0].title,
      reason: 'Full-stack production delivery serving live university users daily.',
      url: PRODUCTION_PROJECTS[0].liveUrl,
      isProduction: true,
    });
  }

  const verdict =
    rawScore >= 85
      ? 'Strong Match — Production-proven across your core stack.'
      : rawScore >= 70
        ? 'Solid Match — Core full-stack fundamentals align well.'
        : 'Partial Match — Strong React/Node foundation with quick ramp-up needed on specialized tooling.';

  const recruiterBrief = [
    `Candidate: Manas Borisagar (${HERO_DATA.roles[0]} | B.Tech CS, Darshan University)`,
    `Match Score: ${rawScore}% — ${verdict}`,
    `Matched Capabilities: ${matchedSkills.length ? matchedSkills.join(', ') : 'React, TypeScript, Node.js, UI Engineering'}`,
    `Proof of Execution: ${relevantProjects.map((p) => `${p.title} (${p.url})`).join(' | ')}`,
    `Experience: ${EXPERIENCES[0].role} at ${EXPERIENCES[0].company} (${EXPERIENCES[0].duration}).`,
  ].join('\n');

  return {
    score: rawScore,
    verdict,
    matchedSkills,
    growthAreas,
    relevantProjects: relevantProjects.slice(0, 3),
    recruiterBrief,
  };
}
