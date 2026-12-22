import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// API endpoint to generate personalized Nigerian meal
app.post("/api/gemini/generate-meal", async (req, res) => {
  try {
    const { ingredients, healthGoal, dietaryPreference } = req.body;

    const prompt = `You are an expert Nigerian clinical nutritionist and master chef.
Create a personalized, healthy Nigerian recipe based on:
- Available Pantry Ingredients: ${ingredients.join(", ")}
- Primary Health Goal: ${healthGoal}
- Dietary Preference: ${dietaryPreference || "None"}

The recipe must authentically use Nigerian ingredients and traditional cooking methods while optimizing for the health goal.
Include traditional Nigerian measurements where appropriate (e.g., Derica, Mudu, cooking spoons, cups, pinches).
Provide a structured JSON response matching the requested schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Name of the Nigerian dish" },
            description: { type: Type.STRING, description: "Appetizing description highlighting health benefits" },
            prepTime: { type: Type.STRING, description: "Preparation time e.g., 20 mins" },
            cookTime: { type: Type.STRING, description: "Cooking time e.g., 35 mins" },
            calories: { type: Type.INTEGER, description: "Estimated calories per serving" },
            healthScore: { type: Type.INTEGER, description: "Health score out of 100" },
            traditionalUnitNote: { type: Type.STRING, description: "Note on traditional measurement used (e.g. 2 cooking spoons of palm oil)" },
            ingredients: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  amount: { type: Type.STRING },
                  category: { type: Type.STRING }
                },
                required: ["name", "amount", "category"]
              }
            },
            steps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Step-by-step cooking instructions"
            },
            healthBenefits: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Clinical health benefits for the selected goal"
            }
          },
          required: ["title", "description", "prepTime", "cookTime", "calories", "healthScore", "traditionalUnitNote", "ingredients", "steps", "healthBenefits"]
        }
      }
    });

    const jsonText = response.text || "{}";
    const recipeData = JSON.parse(jsonText);
    res.json(recipeData);
  } catch (error: any) {
    console.error("Error generating meal:", error);
    res.status(500).json({ error: error.message || "Failed to generate meal" });
  }
});

// API endpoint for AI Nutritionist chat
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    const chat = ai.chats.create({
      model: "gemini-3.8-flash",
      config: {
        systemInstruction: "You are Dr. Nkechi, a warm, expert Nigerian clinical nutritionist and holistic health advisor specializing in traditional Nigerian foods, medicinal herbs (like scent leaf, bitter leaf, ginger, garlic, tiger nut), and managing chronic conditions (diabetes, hypertension, weight management) through local foods. Keep responses concise, practical, and encouraging."
      }
    });

    const response = await chat.sendMessage({
      message: message
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Error in chat:", error);
    res.status(500).json({ error: error.message || "Failed to get AI response" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
