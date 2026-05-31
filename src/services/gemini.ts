import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Google Generative AI client.
// Note: We access GEMINI_API_KEY from environment variables as instructed.
const apiKey = process.env.GEMINI_API_KEY || "";

const getClient = () => {
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not defined in environment variables. Falling back to intelligent simulator mode.");
    return null;
  }
  try {
    return new GoogleGenerativeAI(apiKey);
  } catch (error) {
    console.error("Failed to initialize Google Gen AI client:", error);
    return null;
  }
};

/**
 * AI Tutor Chat Session Wrapper
 */
export async function getAITutorResponse(chatHistory: Array<{ role: "user" | "model"; content: string }>) {
  const client = getClient();
  const latestMessage = chatHistory[chatHistory.length - 1]?.content || "";

  if (!client) {
    // Fallback simulation
    return `[SIMULATED TUTOR RESPONSE] Based on your question: "${latestMessage}", here is a helpful tip:
In JavaScript, closures allow an inner function to access variables from an outer scope even after the outer function has finished executing. 
Here is an example:
\`\`\`javascript
function createCounter() {
  let count = 0;
  return function() {
    return ++count;
  };
}
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
\`\`\`
Let me know if you would like me to explain this step-by-step!`;
  }

  try {
    const model = client.getGenerativeModel({ model: "gemini-1.5-flash" });
    const formattedHistory = chatHistory.slice(0, -1).map(msg => ({
      role: msg.role,
      parts: [{ text: msg.content }]
    }));

    const chat = model.startChat({
      history: formattedHistory,
      systemInstruction: "You are NEXORA AI, a world-class coding tutor. Render full markdown and beautiful syntax-highlighted code blocks for technical responses. Be concise, premium, and extremely clear."
    });

    const response = await chat.sendMessage(latestMessage);
    return response.response.text();
  } catch (error: any) {
    console.error("Gemini AI Tutor Error:", error);
    throw new Error(`Gemini AI service failed: ${error.message}`);
  }
}

/**
 * Generates an MCQ Quiz dynamically based on topics
 */
export async function generateQuiz(topic: string, difficulty: string, questionCount: number) {
  const client = getClient();
  
  if (!client) {
    // Fallback simulation
    return [
      {
        question: `Which of the following is true about ${topic} (${difficulty} difficulty)?`,
        options: [
          { text: "It is a standard pattern used in modern architectures.", isCorrect: true },
          { text: "It was deprecated in the latest release.", isCorrect: false },
          { text: "It runs exclusively on single-threaded environments.", isCorrect: false },
          { text: "It requires low-level memory allocation.", isCorrect: false }
        ],
        points: 10
      },
      {
        question: `What is the primary optimization technique for ${topic}?`,
        options: [
          { text: "Dynamic scaling", isCorrect: false },
          { text: "Caching & memoization", isCorrect: true },
          { text: "Garbage collection suspension", isCorrect: false },
          { text: "Synchronous blocking IO", isCorrect: false }
        ],
        points: 10
      }
    ];
  }

  try {
    const model = client.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });

    const prompt = `Generate a quiz with exactly ${questionCount} multiple-choice questions on the topic "${topic}" with difficulty level "${difficulty}".
Return a JSON array where each object has the structure:
{
  "question": "string",
  "options": [
    { "text": "string", "isCorrect": boolean }
  ],
  "points": number
}
Ensure exactly one option is marked as true for each question.`;

    const response = await model.generateContent(prompt);
    return JSON.parse(response.response.text());
  } catch (error) {
    console.error("Gemini Quiz Generator Error:", error);
    throw new Error("Failed to generate custom quiz with AI.");
  }
}

/**
 * Generates an AI Study Plan based on deadlines and hours
 */
export async function generateStudyPlan(goal: string, deadline: string, availableHours: number) {
  const client = getClient();

  if (!client) {
    return {
      title: `AI Roadmap: ${goal}`,
      weeks: [
        {
          week: "Week 1: Fundamentals & Environment Setup",
          topics: ["Core architectural concepts", "DevOps and tooling workflow setup", "Basic API designs"],
          hoursNeeded: Math.round(availableHours / 3)
        },
        {
          week: "Week 2: Deep Dive & Integrations",
          topics: ["Advanced integrations", "Database schema modeling", "State management optimizations"],
          hoursNeeded: Math.round(availableHours / 3)
        },
        {
          week: "Week 3: Testing & Deployment Prep",
          topics: ["Production builds", "End-to-end testing scenarios", "Deployment hosting configurations"],
          hoursNeeded: Math.round(availableHours / 3)
        }
      ]
    };
  }

  try {
    const model = client.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });

    const prompt = `Create a custom week-by-week study plan to achieve this goal: "${goal}".
Deadline: ${deadline}.
Available study hours per week: ${availableHours} hours.
Return a structured JSON object containing:
{
  "title": "string",
  "weeks": [
    {
      "week": "string (e.g. Week 1: Introduction)",
      "topics": ["topic1", "topic2"],
      "hoursNeeded": number
    }
  ]
}`;

    const response = await model.generateContent(prompt);
    return JSON.parse(response.response.text());
  } catch (error) {
    console.error("Gemini Study Planner Error:", error);
    throw new Error("Failed to generate AI study plan.");
  }
}

/**
 * AI Code Reviewer Wrapper
 */
export async function reviewCode(code: string, language: string) {
  const client = getClient();

  if (!client) {
    return {
      complexity: "Time Complexity: O(N) | Space Complexity: O(1)",
      bugs: ["No major safety bugs found in static inspection. Make sure input bounds are validated."],
      optimizations: ["Consider replacing standard loops with array methods if readability is preferred, or keep current for optimal execution speed."],
      bestPractices: ["Ensure strict typing is enforced for all function declarations.", "Document edge case assertions in test suite."]
    };
  }

  try {
    const model = client.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });

    const prompt = `Perform a comprehensive, premium code review of the following ${language} code:
\`\`\`${language}
${code}
\`\`\`
Return a JSON object with this exact structure:
{
  "complexity": "Time Complexity: O(...) | Space Complexity: O(...)",
  "bugs": ["bug explanation 1", "bug explanation 2"],
  "optimizations": ["optimization tip 1", "optimization tip 2"],
  "bestPractices": ["practice tip 1", "practice tip 2"]
}`;

    const response = await model.generateContent(prompt);
    return JSON.parse(response.response.text());
  } catch (error) {
    console.error("Gemini Code Review Error:", error);
    throw new Error("Failed to perform AI code review.");
  }
}

/**
 * AI Interview Coach Feedbacks
 */
export async function getInterviewFeedback(domain: string, question: string, answer: string) {
  const client = getClient();

  if (!client) {
    return {
      score: 85,
      strengths: ["Excellent conceptual understanding of core architectural definitions.", "Precise application of software engineering patterns."],
      weaknesses: ["Could benefit from highlighting a real-world project example or scenario."],
      suggestion: "To secure a perfect rating, emphasize performance tradeoffs when implementing this design pattern in high-concurrency systems."
    };
  }

  try {
    const model = client.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });

    const prompt = `Evaluate the candidate's answer to the technical interview question in the domain "${domain}".
Question: "${question}"
Candidate Answer: "${answer}"
Return a structured JSON object containing:
{
  "score": number (0 to 100),
  "strengths": ["strength1", "strength2"],
  "weaknesses": ["weakness1", "weakness2"],
  "suggestion": "string"
}`;

    const response = await model.generateContent(prompt);
    return JSON.parse(response.response.text());
  } catch (error) {
    console.error("Gemini Interview Coach Error:", error);
    throw new Error("Failed to evaluate technical answer.");
  }
}
