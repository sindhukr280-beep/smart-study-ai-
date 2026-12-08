export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const { classLevel, subject, language, mode, question } = req.body || {};
  if (!question) return res.status(400).json({ error: "Question missing" });

  const prompt = `You are SMART STUDY AI, a friendly teacher. Answer every question clearly in ${language || "Malayalam"}. Class: ${classLevel || "any"}. Subject: ${subject || "any"}. Task: ${mode}.\n\n${question}`;

  const r = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY
      },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    }
  );
  const data = await r.json();
  const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!answer) return res.status(500).json({ error: data?.error?.message || "No answer" });
  res.json({ answer });
    }
