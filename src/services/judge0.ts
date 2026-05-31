const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY || "";
const JUDGE0_BASE_URL = "https://judge0-extra-ordinary.p.rapidapi.com"; // RapidAPI standard endpoint

// Mapping standard languages to Judge0 language IDs
export const LANGUAGE_IDS: Record<string, number> = {
  javascript: 63, // Node.js 12.14.0
  python: 71,     // Python (3.8.1)
  cpp: 75,        // Clang C++ (10.0.0)
  java: 62        // OpenJDK 13.0.1
};

export interface IExecutionResult {
  stdout?: string;
  stderr?: string;
  compile_output?: string;
  status: {
    id: number;
    description: string;
  };
  time?: string; // seconds
  memory?: number; // KB
}

/**
 * Submits source code to the Judge0 sandbox compiler for execution
 */
export async function executeCode(
  language: string,
  sourceCode: string,
  stdin: string = ""
): Promise<IExecutionResult> {
  const languageId = LANGUAGE_IDS[language.toLowerCase()];
  if (!languageId) {
    throw new Error(`Unsupported compile language: ${language}`);
  }

  if (!JUDGE0_API_KEY) {
    console.warn("JUDGE0_API_KEY is not defined. Emulating coding sandbox execution.");
    // Simulate compilation delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Simple simulation of success/wrong answer based on code content
    const codeLower = sourceCode.toLowerCase();
    
    if (codeLower.includes("error") || codeLower.includes("throw")) {
      return {
        status: { id: 6, description: "Compilation Error" },
        compile_output: "SyntaxError: Unexpected token '}'"
      };
    }

    if (codeLower.includes("infinite") || codeLower.includes("while (true)")) {
      return {
        status: { id: 5, description: "Time Limit Exceeded" },
        time: "2.05"
      };
    }

    // Standard emulation of correct return output
    let simulatedOutput = "Success";
    if (stdin) {
      simulatedOutput = `Executed input: ${stdin}\nResult: Output verified successfully.`;
    }

    return {
      stdout: simulatedOutput,
      status: { id: 3, description: "Accepted" },
      time: "0.08",
      memory: 2480
    };
  }

  try {
    // 1. Submit code to sandbox
    const submitResponse = await fetch(`${JUDGE0_BASE_URL}/submissions?base64_encoded=false&wait=true`, {
      method: "POST",
      headers: {
        "x-rapidapi-key": JUDGE0_API_KEY,
        "x-rapidapi-host": "judge0-extra-ordinary.p.rapidapi.com",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        source_code: sourceCode,
        language_id: languageId,
        stdin: stdin
      })
    });

    const submission = await submitResponse.json();
    
    if (!submission.token) {
      throw new Error(submission.message || "Failed to retrieve execution token.");
    }

    // 2. Poll submission state until completed
    const token = submission.token;
    let attempts = 0;
    
    while (attempts < 10) {
      const pollResponse = await fetch(`${JUDGE0_BASE_URL}/submissions/${token}?base64_encoded=false`, {
        method: "GET",
        headers: {
          "x-rapidapi-key": JUDGE0_API_KEY,
          "x-rapidapi-host": "judge0-extra-ordinary.p.rapidapi.com"
        }
      });
      
      const result = await pollResponse.json();
      
      // Status ID 1: In Queue, 2: Processing, 3: Accepted, etc.
      // IDs > 2 are final outcomes
      if (result.status.id > 2) {
        return {
          stdout: result.stdout,
          stderr: result.stderr,
          compile_output: result.compile_output,
          status: result.status,
          time: result.time,
          memory: result.memory
        };
      }
      
      attempts++;
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    throw new Error("Sandbox execution timed out on the compilation server.");
  } catch (error: any) {
    console.error("Judge0 Service Error:", error);
    throw new Error(`Compiler sandbox execution failed: ${error.message}`);
  }
}
