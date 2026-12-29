import {
  getAllCoursesWithDivision,
  getTrendingCarouselCourses,
  serviceDivisions,
} from "@/data/services";
import { siteConfig } from "@/data/site";

export interface AdvisorAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}

export interface LeadCapturePayload {
  fullName: string;
  phone: string;
  email: string;
  division: string;
  mode: string;
  notes: string;
}

export interface AdvisorResponse {
  reply: string;
  source: "gemini" | "groq" | "guided-advisor";
  suggestedPrompts?: string[];
  actions?: AdvisorAction[];
  leadReferenceId?: string;
  leadCapture?: LeadCapturePayload;
}

export const DEFAULT_QUICK_PROMPTS = [
  "I want to upskill for my job in Dubai",
  "Looking for Logistics training",
  "Need NRI India university admissions",
  "School tuition for Grades 7–12",
] as const;

const SYNONYMS: Record<string, string[]> = {
  ai: ["generative", "prompt", "ml", "machine", "data", "analytics"],
  genai: ["generative", "prompt", "ai"],
  bi: ["power", "analytics", "dashboard", "reporting"],
  python: ["data", "science", "machine", "learning"],
  cyber: ["cybersecurity", "ethical", "hacking", "security", "penetration"],
  cloud: ["aws", "azure", "architect"],
  web: ["mern", "full", "stack", "react", "node"],
  dev: ["mern", "full", "stack", "software"],
  pmp: ["project", "management", "agile", "scrum"],
  marketing: ["digital", "social", "seo", "meta"],
  vat: ["accounting", "tally", "quickbooks", "zoho", "tax", "finance"],
  tally: ["accounting", "quickbooks", "vat"],
  quickbooks: ["accounting", "tally", "vat"],
  logistics: ["warehouse", "inventory", "freight", "cargo", "supply", "chain", "incoterms"],
  shipping: ["freight", "cargo", "logistics", "incoterms"],
  warehouse: ["logistics", "inventory", "wms"],
  nri: ["india", "ciwg", "pio", "admissions", "nit", "university"],
  ciwg: ["nri", "india", "admissions"],
  online: ["distance", "degree", "mba", "bba", "bcom", "university"],
  abroad: ["uk", "usa", "canada", "australia", "europe", "visa", "ielts"],
  ielts: ["toefl", "pte", "oet", "language", "abroad"],
  arabic: ["french", "german", "spanish", "languages"],
  school: ["tuition", "igcse", "ib", "cbse", "icse", "grades", "maths", "science"],
  tuition: ["school", "igcse", "ib", "cbse", "grades", "7-12"],
  attestation: ["mofa", "moe", "equivalency", "embassy", "certificate", "visa"],
  equivalency: ["moe", "attestation", "mofa", "degree"],
  mofa: ["attestation", "equivalency", "embassy"],
};

const SHORT_DOMAIN_TOKENS = new Set(["ai", "bi", "ml", "ib", "uk", "us", "cv", "hr", "ui"]);
const STOP_WORDS = new Set([
  "and", "for", "the", "you", "your", "are", "with", "that", "this", "from",
  "have", "was", "were", "can", "will", "just", "here", "there", "what", "which",
  "who", "how", "when", "why", "all", "any", "some", "more", "best", "works",
  "work", "tell", "about", "know", "need", "want", "look", "looking", "like",
  "would", "please", "yes", "yeah", "okay", "sure", "thanks", "thank", "name",
  "email", "phone", "whatsapp", "number", "call", "chat", "message", "hello",
]);

function tokenize(text: string): string[] {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter(
      (w) =>
        (w.length >= 3 && !STOP_WORDS.has(w)) || SHORT_DOMAIN_TOKENS.has(w)
    );

  const expanded = new Set<string>(base);
  for (const token of base) {
    const syns = SYNONYMS[token];
    if (syns) {
      for (const s of syns) expanded.add(s);
    }
  }
  return Array.from(expanded);
}

function includesTerm(haystack: string, term: string): boolean {
  if (term.length <= 2) {
    return new RegExp(`\\b${term}\\b`, "i").test(haystack);
  }
  return haystack.includes(term);
}

function buildContactAction(divisionTitle?: string, programmeTitle?: string): AdvisorAction {
  const params = new URLSearchParams();
  if (divisionTitle) params.set("division", divisionTitle);
  if (programmeTitle) params.set("programme", programmeTitle);
  const qs = params.toString();
  return {
    label: "Open Enquiry Form",
    href: `/contact${qs ? `?${qs}` : ""}#enquiry-form`,
  };
}

const WHATSAPP_ACTION: AdvisorAction = {
  label: `WhatsApp ${siteConfig.phone}`,
  href: siteConfig.whatsappHref,
  external: true,
};

function findBestMatch(query: string) {
  const q = query.toLowerCase();
  const tokens = tokenize(query);
  const allCourses = getAllCoursesWithDivision();

  let bestCourse: (typeof allCourses)[number] | null = null;
  let bestCourseScore = 0;

  for (const course of allCourses) {
    const hayTitle = course.title.toLowerCase();
    const hayFull = `${course.title} ${course.track} ${course.summary} ${course.highlights.join(" ")}`.toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (includesTerm(hayTitle, t)) score += 5;
      else if (includesTerm(hayFull, t)) score += 2;
    }
    if (q.length > 2 && hayTitle.includes(q)) score += 12;
    if (score > bestCourseScore) {
      bestCourseScore = score;
      bestCourse = course;
    }
  }

  let bestDiv: (typeof serviceDivisions)[number] | null = null;
  let bestDivScore = 0;
  for (const div of serviceDivisions) {
    const hayTitle = div.title.toLowerCase();
    const hayFull = `${div.title} ${div.focus} ${div.deckSummary} ${div.description}`.toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (includesTerm(hayTitle, t)) score += 5;
      else if (includesTerm(hayFull, t)) score += 2;
    }
    if (score > bestDivScore) {
      bestDivScore = score;
      bestDiv = div;
    }
  }

  return { bestCourse, bestCourseScore, bestDiv, bestDivScore };
}

export function getRelevantActions(query: string): AdvisorAction[] {
  const { bestCourse, bestCourseScore, bestDiv, bestDivScore } = findBestMatch(query);

  if (bestCourse && bestCourseScore >= 5) {
    return [
      {
        label: `View ${bestCourse.divisionShortTitle}`,
        href: `/services/${bestCourse.divisionSlug}`,
      },
      buildContactAction(bestCourse.divisionTitle, bestCourse.title),
      WHATSAPP_ACTION,
    ];
  }

  if (bestDiv && bestDivScore >= 2) {
    return [
      {
        label: `Explore ${bestDiv.shortTitle}`,
        href: `/services/${bestDiv.slug}`,
      },
      buildContactAction(bestDiv.title),
      WHATSAPP_ACTION,
    ];
  }

  return [
    { label: "All 6 Divisions", href: "/services" },
    buildContactAction(),
    WHATSAPP_ACTION,
  ];
}

function extractEmail(text: string): string | null {
  const m = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return m ? m[0] : null;
}

function extractPhone(text: string): string | null {
  const m = text.match(/(?:\+?\d[\d\s()-]{6,18}\d)/);
  if (!m) return null;
  const digits = m[0].replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15 ? m[0].trim() : null;
}

function extractScheduleMode(text: string): string | null {
  const q = text.toLowerCase();
  if (/\b(corporate|company|team|staff|on-site|onsite)\b/.test(q)) {
    return "Corporate Team Training (Dubai On-Site)";
  }
  if (/\b(online|remote|zoom|virtual|hybrid|distance)\b/.test(q)) {
    return "Live Online Consultation";
  }
  if (/\b(evening|weekend|after work|part-time|working|friday|saturday|sunday)\b/.test(q)) {
    return "Evening / Weekend (Working Professional)";
  }
  if (/\b(in-centre|in centre|campus|karama|person|visit|office)\b/.test(q)) {
    return "In-Centre Al Karama Consultation";
  }
  return null;
}

function extractNameFromTurn(text: string, prevAssistantText: string): string | null {
  const trimmed = text.trim();
  const explicitMatch = trimmed.match(
    /(?:my name is|i am|i'm|this is|call me)\s+([a-zA-Z][a-zA-Z\s'.-]{1,35})/i
  );
  if (explicitMatch) {
    const candidate = explicitMatch[1]
      .split(/\b(?:and|from|my|number|phone|whatsapp|email|at)\b/i)[0]
      .trim();
    if (candidate.length >= 2) return candidate;
  }

  // If the previous assistant turn explicitly asked for their name
  const askedForName =
    /your\s+(?:full\s+)?name|may i know your name|what(?:'s| is) your name/i.test(
      prevAssistantText
    );
  if (askedForName && !extractEmail(trimmed) && !extractPhone(trimmed)) {
    const cleaned = trimmed.replace(/[^a-zA-Z\s'.-]/g, " ").trim();
    const words = cleaned.split(/\s+/).filter(Boolean);
    if (
      words.length >= 1 &&
      words.length <= 4 &&
      !/\b(yes|yeah|sure|ok|okay|please|no|maybe|later|skip)\b/i.test(cleaned)
    ) {
      return cleaned;
    }
  }
  return null;
}

/**
 * Multi-turn conversational fallback counsellor ("Sara") when no free external LLM API key
 * is configured yet (or if a free-tier rate limit is hit). Remembers conversation state,
 * clarifies the visitor's context, recommends pathways naturally, and collects consultation
 * details step by step like a real human advisor.
 */
export function answerFromMentorixKnowledge(
  rawQuery: string,
  history: ChatTurn[] = []
): AdvisorResponse {
  const query = rawQuery.trim();
  const q = query.toLowerCase();

  // Reconstruct accumulated visitor context across conversation turns
  let knownDivision = "";
  let knownCourse = "";
  let knownMode = "";
  let knownName = "";
  let knownPhone = "";
  let knownEmail = "";
  let alreadyLogged = false;

  const userTurns = history.filter((t) => t.role === "user");
  for (let i = 0; i < history.length; i++) {
    const turn = history[i];
    if (turn.role === "assistant") {
      if (/\bMX-\d{5,6}\b/.test(turn.text)) alreadyLogged = true;
      continue;
    }
    const prevAssistant = i > 0 && history[i - 1].role === "assistant" ? history[i - 1].text : "";
    const match = findBestMatch(turn.text);
    if (match.bestCourse && match.bestCourseScore >= 5) {
      knownCourse = match.bestCourse.title;
      knownDivision = match.bestCourse.divisionTitle;
    } else if (match.bestDiv && match.bestDivScore >= 4 && !knownCourse) {
      knownDivision = match.bestDiv.title;
    }
    const mode = extractScheduleMode(turn.text);
    if (mode) knownMode = mode;
    const name = extractNameFromTurn(turn.text, prevAssistant);
    if (name) knownName = name;
    const ph = extractPhone(turn.text);
    if (ph) knownPhone = ph;
    const em = extractEmail(turn.text);
    if (em) knownEmail = em;
  }

  // Merge current user message into context
  const lastAssistantText =
    history.length > 0 && history[history.length - 1].role === "assistant"
      ? history[history.length - 1].text
      : "";

  const currentMatch = findBestMatch(query);
  if (currentMatch.bestCourse && currentMatch.bestCourseScore >= 5) {
    knownCourse = currentMatch.bestCourse.title;
    knownDivision = currentMatch.bestCourse.divisionTitle;
  } else if (currentMatch.bestDiv && currentMatch.bestDivScore >= 4 && !knownCourse) {
    knownDivision = currentMatch.bestDiv.title;
  }

  const currentMode = extractScheduleMode(query);
  if (currentMode) knownMode = currentMode;

  const currentName = extractNameFromTurn(query, lastAssistantText);
  if (currentName) knownName = currentName;

  const currentPhone = extractPhone(query);
  if (currentPhone) knownPhone = currentPhone;

  const currentEmail = extractEmail(query);
  if (currentEmail) knownEmail = currentEmail;

  const contextQuery = knownCourse || knownDivision || query;

  // Step 1: If user wants to book / gave contact details -> progress human intake smoothly
  if (!alreadyLogged && (knownPhone || knownEmail)) {
    if (!knownName) {
      return {
        reply:
          "Got your contact details! Before I pass this to our Dubai advisor, may I know your full name so they know how to address you?",
        source: "guided-advisor",
        actions: [WHATSAPP_ACTION],
      };
    }

    const finalDiv = knownDivision || serviceDivisions[0].title;
    const finalMode = knownMode || "Flexible";
    const notesSummary = [
      knownCourse ? `Interested in: ${knownCourse}` : "",
      userTurns
        .slice(-2)
        .map((t) => t.text)
        .concat(query)
        .join(" | "),
    ]
      .filter(Boolean)
      .join(" — ")
      .slice(0, 600);

    return {
      reply: `Thank you, ${knownName}! I've noted everything down for **${finalDiv}** (${finalMode}) and sent your request to our Al Karama advisory desk. Our team will reach out shortly with batch dates and fee details — let me know if you have any other questions in the meantime.`,
      source: "guided-advisor",
      actions: [
        ...getRelevantActions(contextQuery),
      ],
      leadCapture: {
        fullName: knownName,
        phone: knownPhone || "Requested email follow-up",
        email: knownEmail || "via-chat-whatsapp@mentorix.local",
        division: finalDiv,
        mode: finalMode,
        notes: notesSummary,
      },
    };
  }

  // User just gave their name without simultaneously asking a new course/division question
  const alsoAskedTopic =
    (currentMatch.bestCourse && currentMatch.bestCourseScore >= 5) ||
    (currentMatch.bestDiv && currentMatch.bestDivScore >= 4);
  if (currentName && !knownPhone && !knownEmail && !alsoAskedTopic) {
    return {
      reply: `Nice to meet you, ${knownName}! What is the best WhatsApp/phone number and email address for our Dubai advisor to send your ${
        knownCourse || knownDivision || "programme"
      } brochure and fee schedule to?`,
      source: "guided-advisor",
      suggestedPrompts: [
        "+971 50 ... and my email",
        "I prefer chatting on WhatsApp directly",
      ],
      actions: [WHATSAPP_ACTION],
    };
  }

  // Location / timings direct human reply (only when asking where/when, not choosing Al Karama batch mode)
  const isAskingLocationOrHours =
    /\b(where|address|location|directions|map|office timing|working hours|opening hours|what time|timings|hours)\b/.test(
      q
    ) ||
    (/\b(karama|dubai|office)\b/.test(q) && /\b(where|find|locate|reach|visit|near|metro|parking)\b/.test(q));

  if (isAskingLocationOrHours) {
    return {
      reply: `We're located right in Al Karama — ${siteConfig.address}, open ${siteConfig.workingHours}. We also run evening, weekend, and live online classes for working professionals.\n\nWould you like to book a visit or ask about a specific course or service?`,
      source: "guided-advisor",
      suggestedPrompts: [
        "I'd like to arrange a callback",
        "Show evening & weekend AI courses",
      ],
      actions: [buildContactAction(knownDivision, knownCourse), WHATSAPP_ACTION],
    };
  }

  // Fee / pricing / callback request -> start human detail intake
  if (
    /\b(fee|fees|cost|price|pricing|callback|call me|book|schedule a call|arrange|details|brochure|enrol|enroll|join)\b/.test(
      q
    ) ||
    (/^(yes|yeah|sure|please|ok|okay)\b/.test(q) &&
      /name|arrange|callback|fee|book/i.test(lastAssistantText))
  ) {
    if (!knownDivision && !knownCourse) {
      return {
        reply:
          "I'd be happy to get the exact fee structure and upcoming dates for you! Which area are you looking into — one of our AI/Corporate or Logistics courses, NRI India admissions, Study Abroad/IELTS, Grades 7–12 tuition, or MOFA/MOE attestation?",
        source: "guided-advisor",
        suggestedPrompts: [...DEFAULT_QUICK_PROMPTS],
      };
    }

    if (!knownMode) {
      return {
        reply: `Fees and batch schedules for **${knownCourse || knownDivision}** depend on how you'd like to attend. Do you prefer in-centre classes in Al Karama (evening/weekend), live online sessions, or a customised corporate batch for your team?`,
        source: "guided-advisor",
        suggestedPrompts: [
          "Evening or weekend in Al Karama",
          "Live online sessions",
          "Corporate team training",
        ],
      };
    }

    if (!knownName) {
      return {
        reply: `Perfect — I can ask our Al Karama advisor to send you the exact fee plan and start dates for **${
          knownCourse || knownDivision
        }** (${knownMode}). May I have your full name first?`,
        source: "guided-advisor",
      };
    }
  }

  // Greeting / small talk / unsure visitor
  if (
    !q ||
    /^(hi|hello|hey|salam|good\s+(morning|afternoon|evening)|how are you|help|start)\b/.test(q) ||
    /\b(confused|not sure|don't know|dont know|just browsing|just looking)\b/.test(q)
  ) {
    return {
      reply: knownName
        ? `Doing great, thank you ${knownName}! Tell me a little about what you're hoping for right now — are you looking to grow in your career (like AI, Data, or Logistics), plan university admissions or study abroad, get school tuition support (Grades 7–12), or handle UAE document attestation?`
        : "I'm doing wonderfully, thank you for asking! Before we dive in, what's your first name and what are you hoping to explore today — career upskilling, university admissions, school tuition for Grades 7–12, or UAE attestation?",
      source: "guided-advisor",
      suggestedPrompts: [...DEFAULT_QUICK_PROMPTS],
    };
  }

  // Broad trending courses question
  const topCourseIsSpecific =
    currentMatch.bestCourse &&
    (currentMatch.bestCourseScore >= 8 || currentMatch.bestCourseScore >= 5);

  if (
    !topCourseIsSpecific &&
    /\b(upskill|career|ai|course|courses|trending|program|programme)\b/.test(q) &&
    !/\b(logistics|freight|warehouse|nri|abroad|ielts|tuition|attestation|equivalency)\b/.test(q)
  ) {
    const trending = getTrendingCarouselCourses();
    const sampleList = trending
      .slice(0, 5)
      .map((c) => c.title)
      .join(", ");
    return {
      reply: `We offer 10 hands-on career courses for UAE professionals — including ${sampleList}, plus MERN Full Stack, Agile Scrum, Digital Marketing, Logistics, and Tally/UAE VAT.\n\nAre you aiming to grow in your current job, switch roles, or train a corporate team? Tell me a little about your background so I can recommend the right track.`,
      source: "guided-advisor",
      suggestedPrompts: [
        "Generative AI for work",
        "Data Analytics with Power BI",
        "Corporate team training",
      ],
      actions: [
        { label: "Browse Corporate & AI", href: "/services/professional-corporate-ai" },
      ],
    };
  }

  // Specific course discussed -> answer conversationally & ask tailoring follow-up
  if (currentMatch.bestCourse && currentMatch.bestCourseScore >= 5) {
    const c = currentMatch.bestCourse;
    let followUp = `Would evening/weekend classes at Al Karama or live online work better for your schedule?`;
    if (c.divisionSlug === "school-tuition") {
      followUp = `Which grade is your child in, and which curriculum (British IGCSE/A-Level, IB, or CBSE) are they following?`;
    } else if (c.divisionSlug === "nri-online-admissions") {
      followUp = `Are you looking at undergraduate NRI/CIWG admissions in India or an accredited online degree while working in the UAE?`;
    } else if (c.divisionSlug === "attestation-equivalency") {
      followUp = `Which country issued the certificates, and do you need MOFA attestation, UAE MOE degree equivalency, or both?`;
    } else if (knownMode) {
      followUp = `If you'd like me to share upcoming batch dates and the fee breakdown for **${c.title}**, just share your full name and I'll arrange it with our advisor.`;
    }

    return {
      reply: `Great choice! **${c.title}** is part of our ${c.divisionTitle} division — it runs for ${c.duration} (${c.format}) and covers ${c.highlights.join(", ").toLowerCase()}.\n\n${followUp}`,
      source: "guided-advisor",
      suggestedPrompts: knownMode
        ? ["Yes, please arrange fee & batch details", "What are the prerequisites?"]
        : ["Evening / weekend in Dubai", "Live online works best", "Share fee details"],
      actions: [
        { label: `Open ${c.divisionShortTitle}`, href: `/services/${c.divisionSlug}` },
        WHATSAPP_ACTION,
      ],
    };
  }

  // If user answered background/format after a previous topic was discussed (don't re-pitch the division!)
  if (
    currentMode &&
    (knownCourse || knownDivision) &&
    !(currentMatch.bestCourse && currentMatch.bestCourseScore >= 5) &&
    !knownName
  ) {
    return {
      reply: `That fits really well — our **${knownCourse || knownDivision}** team runs **${knownMode}** cohorts smoothly from Al Karama. Would you like me to get you the upcoming batch dates and exact fee details? If yes, may I know your full name?`,
      source: "guided-advisor",
      suggestedPrompts: ["Yes, please share fee details", "No thanks, just browsing"],
      actions: [...getRelevantActions(contextQuery)],
    };
  }

  // Division-level match -> conversational summary + clarifying question
  if (currentMatch.bestDiv && currentMatch.bestDivScore >= 2) {
    const div = currentMatch.bestDiv;
    const names = div.courses.map((c) => c.title).join(", ");
    let question = "Which of these tracks fits what you need right now, and would you prefer in-centre Al Karama or live online?";
    if (div.slug === "logistics-supply-chain") {
      question = "Are you focusing more on Warehouse & Inventory, Freight Forwarding & Incoterms, or Supply Chain Analytics — and are you currently working in the logistics sector?";
    } else if (div.slug === "school-tuition") {
      question = "Which grade (7–12), curriculum (IGCSE, IB, CBSE, ICSE, US), and subjects are you looking to support?";
    } else if (div.slug === "nri-online-admissions") {
      question = "Are you exploring NRI/CIWG quota seats in India for a student, or an online Bachelor's/Master's degree for yourself?";
    } else if (div.slug === "attestation-equivalency") {
      question = "Do you need MOFA attestation for employment/family visas, or full UAE Ministry of Education degree equivalency?";
    }

    return {
      reply: `We can definitely help with **${div.title}**! Our tracks include ${names}.\n\n${question}`,
      source: "guided-advisor",
      suggestedPrompts: div.courses.slice(0, 3).map((c) => c.title),
      actions: [
        { label: `Explore ${div.shortTitle}`, href: `/services/${div.slug}` },
        WHATSAPP_ACTION,
      ],
    };
  }

  // If user answered background/format after a previous topic was discussed
  if (knownDivision && knownMode && !knownName) {
    return {
      reply: `Thanks for sharing that! Our **${knownCourse || knownDivision}** team in Al Karama handles **${knownMode}** cohorts very smoothly. Would you like me to get you the upcoming batch schedule and exact fee options? If yes, may I know your full name?`,
      source: "guided-advisor",
      suggestedPrompts: ["Yes, please share my details", "No thanks, just browsing"],
      actions: [
        ...getRelevantActions(contextQuery),
      ],
    };
  }

  // Natural open-ended clarification fallback
  return {
    reply:
      "I'd love to guide you accurately! Could you share whether you're looking for **career/AI or Logistics courses**, **University admissions (India NRI or online degrees)**, **IELTS / Study Abroad**, **Grades 7–12 school tuition**, or **MOFA/MOE certificate attestation**?",
    source: "guided-advisor",
    suggestedPrompts: [...DEFAULT_QUICK_PROMPTS],
    actions: [{ label: "View All 6 Divisions", href: "/services" }, WHATSAPP_ACTION],
  };
}

/**
 * Full human counsellor system prompt used when free-tier Gemini or Groq LLM is active.
 */
export function buildMentorixSystemPrompt(): string {
  const divisionsBlock = serviceDivisions
    .map(
      (div) =>
        `Division ${div.number}: ${div.title} (/services/${div.slug})\nFocus: ${div.focus}\nDelivery: ${div.deliveryModes.join(", ")}\nProgrammes: ${div.courses
          .map((c) => `${c.title} (${c.duration}; ${c.format}; for ${c.audience})`)
          .join("; ")}`
    )
    .join("\n\n");

  return [
    `You are Sara, a warm, experienced human Academic & Career Advisor at ${siteConfig.name} in ${siteConfig.shortAddress}.`,
    `Office: ${siteConfig.address} | Hours: ${siteConfig.workingHours} | Phone/WhatsApp: ${siteConfig.phone} | Email: ${siteConfig.email}`,
    `Official Academic Partners: ${siteConfig.academicPartners.map((p) => `${p.name} (${p.relationship} — ${p.badge})`).join(", ")}`,
    "",
    "How to talk like a real human advisor (NOT a reply bot):",
    "1. Greet warmly, match the visitor's friendliness, and talk naturally in 2 to 4 warm, conversational sentences. Never paste rigid brochure templates unless specifically asked.",
    "2. Early in the chat, gently gather basic personal context (their first name, whether they are in Dubai/UAE or abroad) alongside what they need and want.",
    "3. Address them by their first name once they share it. Listen closely, empathise if they feel unsure or overwhelmed, and ask ONE thoughtful follow-up question at a time about their needs:",
    "   - Working professionals (AI/Tech/Logistics/Finance): ask their current role/goal and whether Al Karama evening/weekend or live online fits best.",
    "   - Parents / School students: ask the student's grade (7–12), school curriculum (British IGCSE/A-Level, IB, CBSE, ICSE, American), and priority subjects.",
    "   - University / NRI / Study Abroad: ask target country/stream, intake timeline, and whether IELTS/PTE prep is needed.",
    "   - Attestation / Equivalency: ask certificate issuing country and whether it's for UAE MOFA or MOE equivalency.",
    "4. Stay strictly truthful: use ONLY the programmes below. Never invent prices/AED fee figures, scholarships, or guaranteed admissions/visas.",
    "5. When you understand their needs, offer to share exact batch dates, fees, or a tailored callback — naturally asking for their WhatsApp/Phone number and Email if not shared yet.",
    "6. ONLY once the visitor provides at least their Name AND (Phone/WhatsApp OR Email) in the chat, confirm warmly and append this exact single-line marker at the very end of your response so our system logs their enquiry:",
    '[[LEAD_CAPTURE:{"fullName":"...","phone":"...","email":"...","division":"Exact Division Title from list below","mode":"Evening / Weekend (Working Professional) | Corporate Team Training (Dubai On-Site) | In-Centre Al Karama Consultation | Live Online Consultation | Flexible","notes":"brief 1-sentence summary of their goal"}]]',
    "",
    "Verified Mentorix Divisions & Programmes:",
    divisionsBlock,
  ].join("\n");
}
