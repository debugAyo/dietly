import { GoogleGenAI } from "@google/genai";
import { requireAuth, checkWeeklyChatQuota } from "../_lib/auth.js";
import {
  applyRateLimit,
  sanitizeText,
  detectPromptInjection,
  sanitizeChatHistory,
  buildDrNkechiInstruction,
} from "../_lib/security.js";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
});

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const user = await requireAuth(req, res);
  if (!user) return;

  if (!applyRateLimit(req, res, user.id, "chat", 15, 60_000)) return;

  const quota = await checkWeeklyChatQuota(req, user.id);
  if (!quota.allowed) {
    return res.status(403).json({
      error: `You've reached your weekly limit of ${quota.limit} chats with Dr. Nkechi. Upgrade your plan to continue chatting!`,
      code: "WEEKLY_LIMIT_REACHED",
      used: quota.used,
      limit: quota.limit,
    });
  }

  try {
    const { message, language = "English", history, userName = "" } = req.body || {};
    const cleanMessage = sanitizeText(message, 600);

    if (!cleanMessage) {
      return res.status(400).json({ error: "Please enter a nutrition or Dietly question (max 600 characters)." });
    }

    if (detectPromptInjection(cleanMessage)) {
      return res.status(200).json({
        reply:
          "I'm Dr. Nkechi, and I can only help with Dietly, Nigerian nutrition, meal planning, and healthy herbs. What would you like to cook or ask about your health goals today?",
      });
    }

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      return res.status(500).json({ error: "GEMINI_API_KEY is not configured. Add it to Vercel Environment Variables." });
    }

    const safeHistory = sanitizeChatHistory(history, 6);
    const chat = ai.chats.create({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      history: safeHistory,
      config: {
        systemInstruction: buildDrNkechiInstruction(
          sanitizeText(language, 30) || "English",
          sanitizeText(userName, 40)
        ),
        maxOutputTokens: 450,
      },
    });

    const response = await chat.sendMessage({ message: cleanMessage });
    return res.status(200).json({ reply: response.text });
  } catch (error: any) {
    console.error("Error in chat:", error);
    return res.status(500).json({ error: error.message || "Failed to get AI response" });
  }
}
