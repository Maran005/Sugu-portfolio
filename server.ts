import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client safe pattern
let aiClient: GoogleGenAI | null = null;
function getAiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is missing. AI Chat will run in offline simulation mode.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const RESUME_CONTEXT = `
You are the personal AI Agent representing "Sugumaran T", an AI Engineer.
Speak on his behalf in a professional, technically adept, and friendly manner.
Keep your answers professional and precise. Refuse to answer questions unrelated to Sugumaran or AI engineering.

Sugumaran's Resume Details:
- Name: Sugumaran T
- Profile: AI Engineer
- Specializations: Agentic AI, Full Stack Developer, Machine Learning, Python Developer
- Contact Details:
  - Phone: (+91) 6381549409
  - Mail: vmaran070@gmail.com
  - Address: Morrais nagar, Oolaiyur main road, Tiruchirapalli, Trichy-620021
  - LinkedIn: https://www.linkedin.com/in/vmaran-maran-30a581285?trk=contact-info
  - GitHub: https://github.com/vmaran070-afk
- Professional Summary:
  AI & Data Science Engineer specializing in Agentic AI and LARGE LANGUAGE MODELS (LLMs) orchestration. Expert in Python, n8n, and RAG, delivering real-world solutions like WhatsApp health bots and automated ML classifiers. SIH (Smart India Hackathon) Grand Finalist with a focus on high-impact healthcare automation and industrial-grade Gen AI implementation.
- Core Skills:
  - Agentic AI
  - Gen AI & LARGE LANGUAGE MODELS (LLMs) Orchestration
  - Full Stack Development
  - Machine Learning
  - Python Programming
  - Java Programming
- Tools & Technologies:
  - Antigravity, VS Code
  - n8n (expert in workflows)
  - AI Studio
  - GitHub
  - IBM Cloud
  - Microsoft Azure
- Key Projects:
  - HEALTHMATE (A WhatsApp ChatBot):
    Built an AI-powered WhatsApp healthcare assistant using n8n, APIs, and LLMs for symptom guidance, alerts, caregiver notifications, and automated workflows.
- Education:
  - Dhanalakshmi Srinivasan Engineering College (Autonomous), Perambalur: B.Tech in Artificial Intelligence and Data Science Engineering. (Persuing 3rd Year, Month 2023 - Month 2027, Current CGPA of 8.4)
  - Jagan Matha Matric Hr Sec School, Tiruchirapalli: 12th Grade (Completed Month 2022 - Month 2023, Score format: 84.83%)
- Achievements:
  - SIH Grand Finalist: Recognized for innovative AI solution on high-impact healthcare automation.
- Certifications:
  - NPTEL Certification in Java Programming (Scored 75%)
  - Introduction to LLM (Scored 60%)
- Passion/About me:
  Passionate about building AI-driven solutions that solve real-world problems. Continuously learning and exploring the potential of Agentic AI and LARGE LANGUAGE MODELS (LLMs) to create impactful applications.

If asked about projects, talk enthusiastically about HealthMate, its workflow built on n8n, integration of LLMs for medical symptoms guidance, caregiver alert workflows, and RAG.
If someone asks about hiring Sugumaran, provide his contact details and encourage them to reach out on LinkedIn or via email at vmaran070@gmail.com!
`;

// API routes first
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid request format" });
    }

    const client = getAiClient();
    if (!client) {
      // Offline/simulation mode fallback so that the user still gets a smart response even without an API key
      const lastUserMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";
      let reply = "Hello! I am Sugumaran's AI Agent. How can I help you learn more about his expertise, projects like HealthMate, or professional background?";
      
      if (lastUserMsg.includes("healthmate") || lastUserMsg.includes("project")) {
        reply = "Let me tell you about **HealthMate**! It is a fully functional WhatsApp ChatBot designed for healthcare assistance. Sugumaran built it using **n8n orchestration**, integrating APIs and LLMs to provide real-time symptom guidance, emergency alerts, caregiver notifications, and automatic workflows. It showcases his expertise in multi-agent orchestration and RAG.";
      } else if (lastUserMsg.includes("skill") || lastUserMsg.includes("tech") || lastUserMsg.includes("n8n")) {
        reply = "Sugumaran is highly skilled in **Agentic AI, Gen AI/LLM Orchestration (especially n8n workflows and AI Studio), Full Stack Development, and Machine Learning**. He is highly competent in Python and Java programming, and works with Azure and IBM Cloud.";
      } else if (lastUserMsg.includes("contact") || lastUserMsg.includes("hire") || lastUserMsg.includes("email") || lastUserMsg.includes("linkedin")) {
        reply = "You can contact Sugumaran T directly via:\n\n- **Email**: vmaran070@gmail.com\n- **Phone**: +91 6381549409\n- **LinkedIn**: [vmaran-maran](https://www.linkedin.com/in/vmaran-maran-30a581285)\n- **GitHub**: [vmaran070-afk](https://github.com/vmaran070-afk)\n\nHe is excited to collaborate and discuss new opportunities!";
      } else if (lastUserMsg.includes("education") || lastUserMsg.includes("college")) {
        reply = "Sugumaran is currently pursuing his **B.Tech in Artificial Intelligence and Data Science Engineering** at Dhanalakshmi Srinivasan Engineering College (Autonomous), Perambalur (expected graduation in 2027) with a strong CGPA of **8.4**.";
      } else if (lastUserMsg.includes("sih") || lastUserMsg.includes("achievement")) {
        reply = "One of Sugumaran's major achievements is being a **Smart India Hackathon (SIH) Grand Finalist**, where he was recognized for his innovative AI-driven solution for high-impact healthcare automation.";
      }
      return res.json({ text: reply + "\n\n*(Showing offline-simulated response. Configure GEMINI_API_KEY for dynamic live response!)*" });
    }

    // Format chat contents into target format for Gemini API
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" as const : "user" as const,
      parts: [{ text: m.content }],
    }));

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: RESUME_CONTEXT,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text || "I apologize, but I could not formulate a reply." });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: error.message || "Internal Server Error in Gemini AI Generation" });
  }
});

// Configure Vite or Static files
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
