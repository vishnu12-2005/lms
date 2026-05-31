"use client";

import React, { useState } from "react";
import Editor from "@monaco-editor/react";
import { Navbar } from "@/components/layout/Navbar";
import { executeCode } from "@/services/judge0";
import {
  Play,
  CheckCircle,
  AlertTriangle,
  Code2,
  ListOrdered,
  Award,
  Terminal,
  RotateCcw,
  ExternalLink
} from "lucide-react";

// Mock Coding Problems
const MOCK_PROBLEMS = [
  {
    id: "prob-1",
    title: "1. Two Sum",
    difficulty: "easy",
    category: "Arrays",
    description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.
You may assume that each input would have exactly one solution, and you may not use the same element twice.
You can return the answer in any order.`,
    exampleInput: "nums = [2,7,11,15], target = 9",
    exampleOutput: "[0,1]",
    constraints: "2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9",
    templates: {
      javascript: `function twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const diff = target - nums[i];\n        if (map.has(diff)) {\n            return [map.get(diff), i];\n        }\n        map.set(nums[i], i);\n    }\n    return [];\n}`,
      python: `def twoSum(nums, target):\n    lookup = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in lookup:\n            return [lookup[diff], i]\n        lookup[num] = i\n    return []`,
      cpp: `#include <vector>\n#include <unordered_map>\nusing namespace std;\n\nvector<int> twoSum(vector<int>& nums, int target) {\n    unordered_map<int, int> map;\n    for (int i = 0; i < nums.size(); ++i) {\n        int diff = target - nums[i];\n        if (map.count(diff)) {\n            return {map[diff], i};\n        }\n        map[nums[i]] = i;\n    }\n    return {};\n}`,
      java: `import java.util.*;\n\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) {\n                return new int[] { map.get(diff), i };\n            }\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
    }
  },
  {
    id: "prob-2",
    title: "2. Reverse Linked List",
    difficulty: "medium",
    category: "Linked Lists",
    description: `Given the head of a singly linked list, reverse the list, and return the reversed list.`,
    exampleInput: "head = [1,2,3,4,5]",
    exampleOutput: "[5,4,3,2,1]",
    constraints: "The number of nodes in the list is the range [0, 5000].\n-5000 <= Node.val <= 5000",
    templates: {
      javascript: `function reverseList(head) {\n    let prev = null;\n    let curr = head;\n    while (curr) {\n        let nextTemp = curr.next;\n        curr.next = prev;\n        prev = curr;\n        curr = nextTemp;\n    }\n    return prev;\n}`,
      python: `def reverseList(head):\n    prev = None\n    curr = head\n    while curr:\n        next_temp = curr.next\n        curr.next = prev\n        prev = curr\n        curr = next_temp\n    return prev`,
      cpp: `ListNode* reverseList(ListNode* head) {\n    ListNode* prev = nullptr;\n    ListNode* curr = head;\n    while (curr) {\n        ListNode* nextTemp = curr->next;\n        curr->next = prev;\n        prev = curr;\n        curr = nextTemp;\n    }\n    return prev;\n}`,
      java: `class Solution {\n    public ListNode reverseList(ListNode head) {\n        ListNode prev = null;\n        ListNode curr = head;\n        while (curr != null) {\n            ListNode nextTemp = curr.next;\n            curr.next = prev;\n            prev = curr;\n            curr = nextTemp;\n        }\n        return prev;\n    }\n}`
    }
  }
];

export default function CodingArena() {
  const [selectedProblem, setSelectedProblem] = useState(MOCK_PROBLEMS[0]);
  const [editorLanguage, setEditorLanguage] = useState<"javascript" | "python" | "cpp" | "java">("javascript");
  const [codeValue, setCodeValue] = useState(selectedProblem.templates.javascript);
  const [consoleTab, setConsoleTab] = useState<"testcases" | "results">("testcases");
  
  // Sandbox execution outcomes
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState<any>(null);

  const handleLanguageChange = (lang: string) => {
    setEditorLanguage(lang as any);
    setCodeValue((selectedProblem.templates as any)[lang] || "");
  };

  const handleProblemChange = (problem: typeof MOCK_PROBLEMS[0]) => {
    setSelectedProblem(problem);
    setCodeValue((problem.templates as any)[editorLanguage] || "");
    setRunResult(null);
    setConsoleTab("testcases");
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setConsoleTab("results");
    setRunResult({ status: "executing", output: "Submitting to compilation sandbox..." });
    
    try {
      const outcome = await executeCode(editorLanguage, codeValue, "Input parameters");
      setRunResult({
        status: outcome.status.description,
        output: outcome.stdout || outcome.compile_output || outcome.stderr || "No standard output returned.",
        time: outcome.time,
        memory: outcome.memory,
        id: outcome.status.id
      });
    } catch (error: any) {
      setRunResult({
        status: "Error",
        output: error.message
      });
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg relative pt-20 flex flex-col h-screen">
      <Navbar />

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* LEFT COLUMN: Problems list & descriptions */}
        <aside className="w-full md:w-80 bg-brand-sec/80 border-r border-white/5 flex flex-col justify-between shrink-0">
          <div className="p-4 border-b border-white/5">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider font-sora">Problems Sidebar</h2>
            <p className="text-xs text-gray-500 font-poppins">Select a LeetCode problem to practice</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {MOCK_PROBLEMS.map((prob) => (
              <button
                key={prob.id}
                onClick={() => handleProblemChange(prob)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 ${
                  selectedProblem.id === prob.id
                    ? "bg-indigo-600/10 border-indigo-500/50"
                    : "bg-white/5 border-transparent hover:bg-white/10"
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${
                    prob.difficulty === "easy"
                      ? "bg-green-500/10 text-green-400"
                      : "bg-yellow-500/10 text-yellow-400"
                  }`}>
                    {prob.difficulty}
                  </span>
                  <span className="text-[10px] text-gray-500">{prob.category}</span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-white leading-snug">{prob.title}</h4>
              </button>
            ))}
          </div>

          <div className="p-4 border-t border-white/5 bg-black/20 text-center text-xs text-gray-500 font-mono">
            Sandbox compiler ready.
          </div>
        </aside>

        {/* CENTER COLUMN: Split-Pane Description and Monaco editor */}
        <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Left Split Pane: Description */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 border-r border-white/5 bg-brand-bg">
            <div className="flex items-center gap-3">
              <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md ${
                selectedProblem.difficulty === "easy" ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-400"
              }`}>
                {selectedProblem.difficulty}
              </span>
              <h1 className="text-2xl font-bold text-white font-sora">{selectedProblem.title}</h1>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Problem Statement</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-poppins whitespace-pre-line">
                {selectedProblem.description}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Constraints</h3>
              <pre className="bg-black/30 border border-white/5 p-4 rounded-xl text-xs font-mono text-gray-400">
                {selectedProblem.constraints}
              </pre>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Example I/O</h3>
              <div className="bg-black/30 border border-white/5 p-4 rounded-xl space-y-2 font-mono text-xs text-gray-400">
                <div><strong className="text-white">Input:</strong> {selectedProblem.exampleInput}</div>
                <div><strong className="text-white">Output:</strong> {selectedProblem.exampleOutput}</div>
              </div>
            </div>
          </div>

          {/* Right Split Pane: Monaco Editor & Console logs */}
          <div className="flex-1 flex flex-col overflow-hidden bg-brand-sec/20">
            {/* Editor toolbar */}
            <div className="bg-black/30 border-b border-white/5 px-4 py-3 flex justify-between items-center">
              <select
                value={editorLanguage}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="bg-brand-sec border border-white/10 rounded-xl px-3 py-1.5 text-xs text-gray-300 font-mono focus:outline-none"
              >
                <option value="javascript">JavaScript (Node.js)</option>
                <option value="python">Python 3</option>
                <option value="cpp">C++ (Clang)</option>
                <option value="java">Java (OpenJDK)</option>
              </select>

              <button
                onClick={() => handleLanguageChange(editorLanguage)}
                className="p-1.5 text-gray-400 hover:text-white rounded-lg bg-white/5"
                title="Reset Template"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Monaco Container */}
            <div className="flex-1 relative min-h-[300px]">
              <Editor
                height="100%"
                language={editorLanguage === "cpp" ? "cpp" : editorLanguage === "java" ? "java" : editorLanguage}
                theme="vs-dark"
                value={codeValue}
                onChange={(val) => setCodeValue(val || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  lineNumbers: "on",
                  roundedSelection: true,
                  scrollbar: {
                    vertical: "visible",
                    horizontal: "visible"
                  }
                }}
              />
            </div>

            {/* Bottom Console Panel */}
            <div className="h-56 bg-brand-sec/80 border-t border-white/5 flex flex-col overflow-hidden">
              <div className="bg-black/40 border-b border-white/5 px-4 py-2 flex gap-4 shrink-0">
                <button
                  onClick={() => setConsoleTab("testcases")}
                  className={`text-xs font-semibold py-1.5 transition-colors ${
                    consoleTab === "testcases" ? "text-cyan-400 border-b-2 border-cyan-400" : "text-gray-400 hover:text-white"
                  }`}
                >
                  Test Cases
                </button>
                <button
                  onClick={() => setConsoleTab("results")}
                  className={`text-xs font-semibold py-1.5 transition-colors ${
                    consoleTab === "results" ? "text-cyan-400 border-b-2 border-cyan-400" : "text-gray-400 hover:text-white"
                  }`}
                >
                  Compiler Output
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 font-mono text-xs leading-relaxed text-gray-300">
                {consoleTab === "testcases" && (
                  <div className="space-y-3">
                    <span className="text-gray-500 font-bold block">Simulated STDIN parameters:</span>
                    <pre className="bg-black/20 p-3 rounded-lg border border-white/5 text-gray-400">
                      {selectedProblem.exampleInput}
                    </pre>
                  </div>
                )}

                {consoleTab === "results" && (
                  <div>
                    {!runResult && <div className="text-gray-500">Run code to see compiled results.</div>}
                    {runResult && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                            runResult.id === 3
                              ? "bg-green-500/10 text-green-400"
                              : runResult.status === "executing"
                              ? "bg-indigo-500/10 text-indigo-400 animate-pulse"
                              : "bg-red-500/10 text-red-400"
                          }`}>
                            {runResult.status}
                          </span>
                          {runResult.time && <span className="text-[10px] text-gray-500">Time: {runResult.time}s</span>}
                        </div>
                        <pre className="bg-black/35 p-3 rounded-lg border border-white/5 text-gray-200 overflow-x-auto">
                          {runResult.output}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom Exec buttons */}
              <div className="bg-black/40 border-t border-white/5 px-4 py-3 flex justify-end gap-3 shrink-0">
                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="px-5 py-2 rounded-xl bg-white/5 border border-white/5 text-xs font-bold text-gray-300 hover:text-white transition-colors disabled:opacity-50"
                >
                  {isRunning ? "Running..." : "Run Tests"}
                </button>
                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="btn-primary px-6 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Submit Code
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
