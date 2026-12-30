import { GoogleGenAI } from "@google/genai";

const DEFAULT_MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "AI letter generation is not configured on this server yet."
    });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const habits = Array.isArray(body.habits) ? body.habits : [];
    const goals = Array.isArray(body.goals) ? body.goals : [];

    const completedHabits = habits.filter((h) => h && h.done).map((h) => h.name);
    const activeGoals = goals.filter((g) => g && !g.completed).map((g) => g.title);

    const prompt = [
      "Write a warm, grounded, personal letter from the user's future self (about 200-260 words).",
      "Start with 'Dear me,' and end with 'With gratitude, Future You'.",
      "Avoid clichés and toxic positivity. Reference the user's real progress below.",
      `Completed habits today: ${completedHabits.length ? completedHabits.join(", ") : "None yet today"}.`,
      `Active goals: ${activeGoals.length ? activeGoals.join(", ") : "None added yet"}.`
    ].join("\n");

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: DEFAULT_MODEL,
      contents: prompt
    });

    const letter = response?.text?.trim();
    if (!letter) {
      return res.status(502).json({
        error: "The AI service returned an empty letter. Please try again."
      });
    }

    return res.status(200).json({ letter, model: DEFAULT_MODEL });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return res.status(400).json({ error: "Invalid JSON request body." });
    }
    return res.status(500).json({
      error: "Could not generate your letter right now. Please try again."
    });
  }
}
