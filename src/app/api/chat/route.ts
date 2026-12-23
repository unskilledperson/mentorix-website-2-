import { randomInt } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { serviceDivisions } from "@/data/services";
import { siteConfig } from "@/data/site";
import {
  answerFromMentorixKnowledge,
  buildMentorixSystemPrompt,
  getRelevantActions,
  type AdvisorResponse,
  type ChatTurn,
  type LeadCapturePayload,
} from "@/lib/advisor-engine";
import { persistSubmission } from "@/lib/lead-storage";

const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 15;
const ipBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    ipBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipBuckets.set(ip, recent);
  if (ipBuckets.size > 500) {
    const oldest = ipBuckets.keys().next().value;
    if (oldest) ipBuckets.delete(oldest);
  }
  return false;
}

async function saveChatLead(lead: LeadCapturePayload): Promise<string | undefined> {
  const fullName = String(lead.fullName ?? "").trim().slice(0, 120);
  const phone = String(lead.phone ?? "").trim().slice(0, 40);
  const email = String(lead.email ?? "").trim().slice(0, 160);
  if (!fullName || (!phone && !email)) return undefined;

  const validDivision =
    serviceDivisions.find((d) => d.title === lead.division)?.title ??
    serviceDivisions[0].title;

  const ref = `MX-${randomInt(100000, 999999)}`;
  const table = process.env.SUPABASE_ENQUIRIES_TABLE || "consultation_enquiries";
  const payload = {
    type: "consultation_chat",
    reference_id: ref,
    full_name: fullName,
    phone: phone || "Not provided",
    email: email || "Not provided",
    division: validDivision,
    format: String(lead.mode || "Flexible").slice(0, 100),
    notes: String(lead.notes || "Captured via Mentorix Advisor chat").slice(0, 1200),
    submitted_at: new Date().toISOString(),
  };

  const ok = await persistSubmission(
    table,
    `New AI Chat Enquiry (${ref}) — ${validDivision}`,
    `Source: Mentorix Website Chat\nReference: ${ref}\nName: ${fullName}\nPhone: ${payload.phone}\nEmail: ${payload.email}\nDivision: ${validDivision}\nFormat: ${payload.format}\nNotes:\n${payload.notes}`,
    email || siteConfig.email,
    payload
  );

  return ok ? ref : undefined;
}

function parseLlmLeadMarker(rawText: string): {
  cleanReply: string;
  lead?: LeadCapturePayload;
} {
  const markerRegex = /\[\[LEAD_CAPTURE:(\{[\s\S]*?\})\]\]\s*$/;
  const match = rawText.match(markerRegex);
  if (!match) {
    return { cleanReply: rawText.trim() };
  }
  const cleanReply = rawText.replace(markerRegex, "").trim();
  try {
    const parsed = JSON.parse(match[1]) as Partial<LeadCapturePayload>;
    if (parsed.fullName && (parsed.phone || parsed.email)) {
      return {
        cleanReply,
        lead: {
          fullName: String(parsed.fullName),
          phone: String(parsed.phone || ""),
          email: String(parsed.email || ""),
          division: String(parsed.division || serviceDivisions[0].title),
          mode: String(parsed.mode || "Flexible"),
          notes: String(parsed.notes || ""),
        },
      };
    }
  } catch {
    // Ignore malformed marker gracefully
  }
  return { cleanReply };
}

async function callFreeGemini(
  message: string,
  history: ChatTurn[],
  apiKey: string
): Promise<string | null> {
  const configured = process.env.GEMINI_MODEL?.trim();
  const candidates = configured
    ? [configured, "gemini-3.5-flash-lite"]
    : ["gemini-3.5-flash-lite", "gemini-2.5-flash"];

  const contents = [
    ...history.map((turn) => ({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.text }],
    })),
    { role: "user", parts: [{ text: message }] },
  ];

  for (const model of Array.from(new Set(candidates))) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: buildMentorixSystemPrompt() }],
          },
          contents,
          generationConfig: {
            temperature: 0.65,
            maxOutputTokens: 1024,
          },
        }),
        signal: AbortSignal.timeout(9500),
      }
    );

    if (res.status === 404) continue;
    if (!res.ok) return null;
    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string; thought?: boolean }> };
      }>;
    };
    const parts = data.candidates?.[0]?.content?.parts ?? [];
    const text = parts
      .filter((part) => !part.thought && typeof part.text === "string")
      .map((part) => part.text)
      .join("")
      .trim();
    if (text) return text;
  }
  return null;
}

async function callFreeGroq(
  message: string,
  history: ChatTurn[],
  apiKey: string
): Promise<string | null> {
  const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
  const messages = [
    { role: "system", content: buildMentorixSystemPrompt() },
    ...history.map((turn) => ({
      role: turn.role,
      content: turn.text,
    })),
    { role: "user", content: message },
  ];

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.65,
      max_tokens: 720,
    }),
    signal: AbortSignal.timeout(9500),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return data.choices?.[0]?.message?.content?.trim() || null;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";

  if (isRateLimited(ip)) {
    return NextResponse.json<AdvisorResponse>(
      {
        reply:
          "You've sent quite a few messages in a row—give me a moment, or feel free to message our team directly on WhatsApp (+971 50 435 2021).",
        source: "guided-advisor",
        actions: getRelevantActions(""),
      },
      { status: 429 }
    );
  }

  let body: { message?: unknown; history?: unknown };
  try {
    body = (await req.json()) as { message?: unknown; history?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const message =
    typeof body.message === "string" ? body.message.trim().slice(0, 500) : "";

  const history: ChatTurn[] = Array.isArray(body.history)
    ? body.history
        .slice(-10)
        .filter(
          (item): item is ChatTurn =>
            Boolean(item) &&
            typeof item === "object" &&
            (item.role === "user" || item.role === "assistant") &&
            typeof item.text === "string"
        )
        .map((item) => ({
          role: item.role,
          text: item.text.slice(0, 700),
        }))
    : [];

  if (!message) {
    return NextResponse.json<AdvisorResponse>(
      answerFromMentorixKnowledge("", history)
    );
  }

  const contextHint = [...history.map((h) => h.text), message].join(" ");
  const geminiKey =
    process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY || "";
  const groqKey = process.env.GROQ_API_KEY || "";

  const fallbackState = answerFromMentorixKnowledge(message, history);

  // 1. Free-tier Google Gemini conversational advisor
  if (geminiKey) {
    try {
      const raw = await callFreeGemini(message, history, geminiKey);
      if (raw) {
        const { cleanReply, lead } = parseLlmLeadMarker(raw);
        const effectiveLead = lead ?? fallbackState.leadCapture;
        const leadRef = effectiveLead ? await saveChatLead(effectiveLead) : undefined;
        return NextResponse.json<AdvisorResponse>({
          reply: cleanReply,
          source: "gemini",
          actions: getRelevantActions(contextHint),
          leadReferenceId: leadRef,
        });
      }
    } catch {
      // Fall through cleanly
    }
  }

  // 2. Free-tier Groq conversational advisor
  if (groqKey) {
    try {
      const raw = await callFreeGroq(message, history, groqKey);
      if (raw) {
        const { cleanReply, lead } = parseLlmLeadMarker(raw);
        const effectiveLead = lead ?? fallbackState.leadCapture;
        const leadRef = effectiveLead ? await saveChatLead(effectiveLead) : undefined;
        return NextResponse.json<AdvisorResponse>({
          reply: cleanReply,
          source: "groq",
          actions: getRelevantActions(contextHint),
          leadReferenceId: leadRef,
        });
      }
    } catch {
      // Fall through cleanly
    }
  }

  // 3. Multi-turn conversational fallback intake ("Sara — Guided Advisor")
  let leadReferenceId: string | undefined;
  if (fallbackState.leadCapture) {
    leadReferenceId = await saveChatLead(fallbackState.leadCapture);
  }

  return NextResponse.json<AdvisorResponse>({
    reply: fallbackState.reply,
    source: "guided-advisor",
    suggestedPrompts: fallbackState.suggestedPrompts,
    actions: fallbackState.actions,
    leadReferenceId,
  });
}
