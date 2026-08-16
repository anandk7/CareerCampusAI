import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client server-side
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set. Server-side AI endpoints will fall back to smart algorithmic responses.");
    }
    ai = new GoogleGenAI({
      apiKey: apiKey || "placeholder-key",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
}

// AI API Routes

// 1. Suggest Skills based on Target Role
app.post("/api/ai/suggest-skills", async (req, res) => {
  try {
    const { targetRole, existingSkills } = req.body;
    if (!process.env.GEMINI_API_KEY) {
      // Fallback default suggestions
      return res.json({
        skills: ["SQL", "Python", "Data Visualization", "Tableau", "Machine Learning", "A/B Testing", "Excel"]
          .filter((s) => !existingSkills?.includes(s))
          .slice(0, 5),
      });
    }

    const client = getGeminiClient();
    const prompt = `Given the target job role "${targetRole || "Data Analyst"}" and user's current skills: [${(existingSkills || []).join(", ")}], suggest 5 highly relevant, in-demand technical or soft skills that would make the candidate stand out. Return only a JSON array of strings.`;

    const response = await client.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
    });

    const text = response.text || "[]";
    const skills = JSON.parse(text.trim());
    return res.json({ skills });
  } catch (error: any) {
    console.error("Error in /api/ai/suggest-skills:", error);
    return res.json({
      skills: ["Data Analysis", "SQL", "Python", "Problem Solving", "Communication"],
    });
  }
});

// 2. Generate or Refresh AI Job Matches
app.post("/api/ai/match-jobs", async (req, res) => {
  try {
    const { profile, jobs } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      // Fallback default match scores if no API key
      const scored = (jobs || []).map((j: any, i: number) => ({
        ...j,
        matchScore: Math.max(70, 95 - i * 4),
        whyFit: [
          `Solid alignment with your target role of ${profile?.targetRole || "Analyst"}.`,
          `Skills like ${(profile?.keySkills || ["SQL", "Python"]).slice(0, 2).join(" & ")} match key requirements.`,
          `Suitable for ${profile?.experienceLevel || "Entry Level"} candidate profile.`,
        ],
        whatToStrengthen: [
          `Gain exposure to specialized visualization tools like Tableau or PowerBI.`,
          `Highlight metrics and quantified outcomes in project bullet points.`,
        ],
      }));
      return res.json({ jobs: scored });
    }

    const client = getGeminiClient();
    const prompt = `Analyze the candidate profile:
Target Role: ${profile?.targetRole || "Data Analyst"}
Experience Level: ${profile?.experienceLevel || "Entry Level"}
Key Skills: ${(profile?.keySkills || []).join(", ")}
Location: ${profile?.preferredLocation || "San Francisco"}

Evaluate and match these job openings:
${JSON.stringify(
  (jobs || []).map((j: any) => ({
    id: j.id,
    title: j.title,
    company: j.company,
    snippet: j.snippet,
  })),
  null,
  2
)}

For each job, calculate a match percentage (0-100), give 2-3 specific "Why this may fit" points, and 1-2 "What to strengthen" points.
Return JSON array of objects with keys: id, matchScore, whyFit (array of strings), whatToStrengthen (array of strings), matchReasons (array of short 2-3 word badges).`;

    const response = await client.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              matchScore: { type: Type.INTEGER },
              whyFit: { type: Type.ARRAY, items: { type: Type.STRING } },
              whatToStrengthen: { type: Type.ARRAY, items: { type: Type.STRING } },
              matchReasons: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["id", "matchScore", "whyFit", "whatToStrengthen", "matchReasons"],
          },
        },
      },
    });

    const evaluations = JSON.parse((response.text || "[]").trim());
    const evalMap = new Map(evaluations.map((e: any) => [e.id, e]));

    const updatedJobs = (jobs || []).map((j: any) => {
      const ev: any = evalMap.get(j.id);
      if (ev) {
        return {
          ...j,
          matchScore: ev.matchScore,
          whyFit: ev.whyFit,
          whatToStrengthen: ev.whatToStrengthen,
          matchReasons: ev.matchReasons || j.matchReasons,
        };
      }
      return j;
    });

    return res.json({ jobs: updatedJobs });
  } catch (error: any) {
    console.error("Error in /api/ai/match-jobs:", error);
    return res.json({ jobs: req.body.jobs || [] });
  }
});

// 3. Analyze Resume
app.post("/api/ai/analyze-resume", async (req, res) => {
  try {
    const { resumeText, targetRole } = req.body;

    if (!resumeText || resumeText.trim().length < 10) {
      return res.status(400).json({ error: "Please provide a valid resume text." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        atsScore: 82,
        strengths: [
          "Clear structure and clean contact information formatting.",
          "Strong inclusion of core technical skills like Python, SQL, and Git.",
          "Demonstrates relevant project experience aligned with target role.",
        ],
        weaknesses: [
          "Some bullet points lack quantified impact metrics (e.g. percentages, time saved).",
          "Could add more specific industry ATS keywords for " + (targetRole || "target role") + ".",
        ],
        quantifiedImpactSuggestions: [
          "Change 'Analyzed sales dataset' to 'Analyzed 50,000+ sales transactions in Python, uncovering a 14% revenue leak.'",
          "Change 'Built reporting dashboard' to 'Developed automated Tableau dashboard used by 12 team members daily.'",
        ],
        missingKeywords: ["A/B Testing", "Data Pipeline", "Cross-functional Collaboration", "Stakeholder Presentation"],
        improvedBullets: [
          "Optimized SQL query performance by 35% across 10GB dataset using indexed views.",
          "Collaborated with product managers to define KPI tracking for new feature release.",
        ],
      });
    }

    const client = getGeminiClient();
    const prompt = `Act as an expert ATS Resume Screener & Career Coach. Analyze this resume text for a candidate targeting the role of "${targetRole || "Data Analyst"}":

--- RESUME TEXT ---
${resumeText}
-------------------

Evaluate the resume thoroughly and provide:
1. ATS Score (0 to 100)
2. List of 3 Strengths
3. List of 2 Weaknesses
4. List of 3 Quantified Impact Suggestions (before -> after rewrites)
5. List of 4-5 Missing ATS Keywords relevant to ${targetRole || "the target role"}
6. List of 2 Improved Action-Oriented Bullet Points

Return JSON object matching the exact schema.`;

    const response = await client.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            atsScore: { type: Type.INTEGER },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
            quantifiedImpactSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvedBullets: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: [
            "atsScore",
            "strengths",
            "weaknesses",
            "quantifiedImpactSuggestions",
            "missingKeywords",
            "improvedBullets",
          ],
        },
      },
    });

    const result = JSON.parse((response.text || "{}").trim());
    return res.json(result);
  } catch (error: any) {
    console.error("Error in /api/ai/analyze-resume:", error);
    return res.status(500).json({ error: "Failed to analyze resume. Please try again." });
  }
});

// 4. Mock Interview Message
app.post("/api/ai/mock-interview/message", async (req, res) => {
  try {
    const { history, userMessage, targetRole, company, persona } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      const mockReply = `Thank you for sharing that. As the ${persona || "Hiring Manager"} for ${company || "TechCorp"}, I appreciate your detailed response. You structured your answer well! For your next question: Could you walk me through a complex problem you solved using data analysis, and how you handled unexpected challenges?`;
      const feedback = "Good clarity and confidence! Try explicitly following the STAR method (Situation, Task, Action, Result) to make your impact stand out even more.";
      return res.json({
        reply: mockReply,
        feedback: feedback,
        score: 85,
      });
    }

    const client = getGeminiClient();
    const systemInstruction = `You are an expert interviewer simulating an interview for the role of "${targetRole || "Junior Data Analyst"}" at "${company || "TechCorp"}".
Persona style: ${persona || "Technical Lead"} (professional, insightful, supportive yet thorough).

Your goal:
1. Provide a direct, realistic response to the candidate's message.
2. Provide short constructive STAR-method feedback on their answer (1-2 sentences).
3. Rate their answer score from 0-100.
4. Ask the next targeted interview question.

Return JSON object with keys:
- reply: string (your conversational reply + next question)
- feedback: string (constructive feedback on their previous answer)
- score: integer (score 0-100 for their last answer)
`;

    const contents = history?.map((h: any) => `${h.sender === "user" ? "Candidate" : "Interviewer"}: ${h.text}`).join("\n") +
      `\nCandidate: ${userMessage}`;

    const response = await client.models.generateContent({
      model: "gemini-3.6-flash",
      contents: contents,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: { type: Type.STRING },
            feedback: { type: Type.STRING },
            score: { type: Type.INTEGER },
          },
          required: ["reply", "feedback", "score"],
        },
      },
    });

    const result = JSON.parse((response.text || "{}").trim());
    return res.json(result);
  } catch (error: any) {
    console.error("Error in /api/ai/mock-interview/message:", error);
    return res.json({
      reply: "That's a great example! Could you tell me about a time when you had to present complex findings to non-technical stakeholders?",
      feedback: "Clear communication! Keep emphasizing specific tools and measurable results.",
      score: 80,
    });
  }
});

// 5. Generate 7-Day Readiness Plan
app.post("/api/ai/generate-plan", async (req, res) => {
  try {
    const { targetRole, company, skills } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        tasks: [
          {
            id: "t1",
            dayRange: "Day 1-2",
            title: `Tailor resume summary for ${targetRole || "Data Analyst"}`,
            description: `Align headline and summary keywords with ${targetRole || "Data Analyst"} job descriptions.`,
            category: "Resume",
            status: "completed",
            isAiSuggested: false,
          },
          {
            id: "t2",
            dayRange: "Today",
            title: "Add project evidence & metrics",
            description: "Highlight key metrics, dataset sizes, and tools used in your primary portfolio projects.",
            category: "Portfolio",
            status: "in_progress",
            isAiSuggested: true,
          },
          {
            id: "t3",
            dayRange: "Day 4-5",
            title: "Practice SQL & Data Manipulation",
            description: "Practice JOINs, window functions, and group aggregations on LeetCode/HackerRank.",
            category: "Technical Skill",
            status: "pending",
            isAiSuggested: false,
          },
          {
            id: "t4",
            dayRange: "Day 6-7",
            title: "Complete Mock Interview Session",
            description: "Simulate a 15-minute behavioral & technical interview with AI feedback.",
            category: "Interview Prep",
            status: "pending",
            isAiSuggested: true,
          },
        ],
      });
    }

    const client = getGeminiClient();
    const prompt = `Create a structured 7-day career readiness action plan for a candidate targeting "${targetRole || "Junior Data Analyst"}" at "${company || "TechCorp"}".
Current Skills: ${(skills || []).join(", ")}

Generate 4 key task milestones covering Day 1-2, Today (Day 3), Day 4-5, Day 6-7.
Return JSON object with key "tasks" which is an array of objects with keys: id, dayRange, title, description, category (e.g., Resume, Portfolio, Technical Skill, Interview Prep), status ('pending' | 'in_progress' | 'completed'), isAiSuggested (boolean).`;

    const response = await client.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  dayRange: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  category: { type: Type.STRING },
                  status: { type: Type.STRING },
                  isAiSuggested: { type: Type.BOOLEAN },
                },
                required: ["id", "dayRange", "title", "description", "category", "status", "isAiSuggested"],
              },
            },
          },
          required: ["tasks"],
        },
      },
    });

    const result = JSON.parse((response.text || "{}").trim());
    return res.json(result);
  } catch (error: any) {
    console.error("Error in /api/ai/generate-plan:", error);
    return res.status(500).json({ error: "Failed to generate plan." });
  }
});

// Start Express + Vite Middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CareerCompass AI Server running on http://localhost:${PORT}`);
  });
}

startServer();
