/**
 * Optional serverless endpoint (Cloudflare Pages Functions / Edge runtime compatible)
 * keeping GEMINI_API_KEY strictly on the server — never bundled in client JS.
 */
import { GoogleGenAI } from '@google/genai';

interface Env {
  GEMINI_API_KEY?: string;
}

interface EventContext {
  request: Request;
  env: Env;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 12;
const requestLog = new Map<string, number[]>();

function isRateLimited(clientIp: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(clientIp) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    requestLog.set(clientIp, recent);
    return true;
  }
  recent.push(now);
  requestLog.set(clientIp, recent);
  return false;
}

function sanitizePrompt(input: unknown): string {
  if (typeof input !== 'string') return '';
  return input.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, 400);
}

const SYSTEM_CONTEXT = `You are Manas Borisagar's concise engineering portfolio assistant.
Facts only:
- B.Tech CS student & Web Designing Teaching Assistant at Darshan University for Batch 2025 (Dec 2025 - Apr 2026, Sem 2) and Batch - 2026 (Jul 2026 - Dec 2026, Sem 1, including Tailwind CSS), Rajkot, Gujarat.
- Live production systems: Zorko Somu Cafe (zorko-somu.cafe), Typing Speed Test App (typingspeedtestapp.com with ASWDC Cell), GraphVerse, and Placement Preparation App.
- Core stack: React, TypeScript, Next.js, Tailwind CSS, Three.js, Node.js, Express.js, NestJS, MongoDB, SQL, Supabase, Java, Python.
Keep answers concise (under 90 words), factual, and helpful.`;

export async function onRequestPost(context: EventContext): Promise<Response> {
  const clientIp = context.request.headers.get('CF-Connecting-IP') ?? 'unknown';
  if (isRateLimited(clientIp)) {
    return Response.json({ error: 'Too many requests. Please wait a minute.' }, { status: 429 });
  }

  if (!context.env.GEMINI_API_KEY) {
    return Response.json({ error: 'Service unconfigured.' }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await context.request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const question = sanitizePrompt((body as { question?: unknown })?.question);
  if (question.length < 2) {
    return Response.json({ error: 'Question must be at least 2 characters.' }, { status: 400 });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: context.env.GEMINI_API_KEY });
    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${SYSTEM_CONTEXT}\n\nVisitor question: ${question}`,
    });

    const text = (result.text ?? '').trim();
    if (!text) {
      return Response.json({ error: 'Empty response generated.' }, { status: 502 });
    }

    return Response.json({ answer: text, highlights: [] }, { status: 200 });
  } catch {
    return Response.json({ error: 'Unable to process request right now.' }, { status: 502 });
  }
}
