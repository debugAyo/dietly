import { GoogleGenAI } from "@google/genai";

const DEFAULT_FALLBACK_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3.1-flash-lite-preview",
  "gemini-flash-lite-latest",
  "gemini-3.6-flash",
];

export function getCandidateModels(): string[] {
  const preferred = process.env.GEMINI_MODEL?.trim();
  const list = preferred
    ? [preferred, ...DEFAULT_FALLBACK_MODELS]
    : [...DEFAULT_FALLBACK_MODELS];
  return Array.from(new Set(list));
}

function isTransientHighDemandError(err: any): boolean {
  const status = err?.status ?? err?.code;
  if (status === 503 || status === 429 || status === 500) return true;
  const msg = String(err?.message || err || "");
  return /503|UNAVAILABLE|high demand|overloaded|temporarily|rate limit|RESOURCE_EXHAUSTED/i.test(msg);
}

export function formatGeminiError(err: any, fallbackMessage: string): string {
  const raw = String(err?.message || "");
  if (isTransientHighDemandError(err)) {
    return "Our AI nutrition chef is temporarily busy due to high demand. Please wait a few seconds and try again.";
  }
  if (/API_KEY_INVALID|API key not valid/i.test(raw)) {
    return "AI service key is invalid. Please check GEMINI_API_KEY in Vercel Environment Variables.";
  }
  if (/404|NOT_FOUND/i.test(raw)) {
    return "The configured AI model is temporarily unavailable. Please try again shortly.";
  }
  return fallbackMessage;
}

export async function generateContentWithFallback(
  ai: GoogleGenAI,
  params: Omit<Parameters<GoogleGenAI["models"]["generateContent"]>[0], "model">
) {
  const models = getCandidateModels();
  let lastError: any = null;

  for (const model of models) {
    try {
      return await ai.models.generateContent({ ...params, model });
    } catch (err: any) {
      lastError = err;
      console.warn(`Gemini model "${model}" failed:`, err?.status || err?.message || err);
      if (!isTransientHighDemandError(err)) {
        // Still try fallback on 404 model-not-found
        const msg = String(err?.message || "");
        if (!/404|NOT_FOUND/i.test(msg)) throw err;
      }
      await new Promise((r) => setTimeout(r, 350));
    }
  }

  throw lastError || new Error("All Gemini models are temporarily unavailable.");
}

export async function sendChatWithFallback(
  ai: GoogleGenAI,
  options: {
    history: any[];
    systemInstruction: string;
    message: string;
    maxOutputTokens?: number;
  }
) {
  const models = getCandidateModels();
  let lastError: any = null;

  for (const model of models) {
    try {
      const chat = ai.chats.create({
        model,
        history: options.history,
        config: {
          systemInstruction: options.systemInstruction,
          maxOutputTokens: options.maxOutputTokens ?? 450,
        },
      });
      return await chat.sendMessage({ message: options.message });
    } catch (err: any) {
      lastError = err;
      console.warn(`Gemini chat model "${model}" failed:`, err?.status || err?.message || err);
      if (!isTransientHighDemandError(err)) {
        const msg = String(err?.message || "");
        if (!/404|NOT_FOUND/i.test(msg)) throw err;
      }
      await new Promise((r) => setTimeout(r, 350));
    }
  }

  throw lastError || new Error("All Gemini models are temporarily unavailable.");
}
