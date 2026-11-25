import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Terminal as TerminalIcon,
  Copy,
  Check,
  FileCode,
  Braces,
  Cpu,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export const TerminalPreview: React.FC = () => {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<"python" | "json" | "cpp" | "bash">("python");
  const [copied, setCopied] = useState(false);

  const codeSnippets = {
    python: `# Peddireddy Sai Kumar Reddy — Computer Science Profile
class Developer:
    def __init__(self):
        self.name = "Peddireddy Sai Kumar Reddy"
        self.institution = "Aurora Deemed to be University"
        self.role = "Computer Science Student | Aspiring Full Stack Developer"
        self.skills = ["HTML", "CSS", "Python", "C++", "Frontend", "Backend", "Editing"]

    def mission(self):
        return "Turning ideas into digital experiences through creative development."

sai = Developer()
print(sai.mission())`,

    json: `{
  "developer": "Peddireddy Sai Kumar Reddy",
  "college": "Aurora Deemed to be University",
  "contact": {
    "email": "saikumarreddy4681@gmail.com",
    "phone": "6300574681",
    "github": "https://github.com/saikumarreddy4681-hub",
    "linkedin": "https://linkedin.com/in/sai-kumar-reddy-peddireddy-052807377"
  },
  "skills": [
    "HTML", "CSS", "Python", "C++",
    "Frontend Development", "Backend Development", "Editing"
  ]
}`,

    cpp: `#include <iostream>
#include <string>

class Candidate {
public:
    std::string name = "Peddireddy Sai Kumar Reddy";
    std::string college = "Aurora Deemed to be University";

    void summary() const {
        std::cout << name << " | Computer Science Engineering\\n";
    }
};

int main() {
    Candidate sai;
    sai.summary();
    return 0;
}`,

    bash: `#!/usr/bin/env bash
# Run Obsidian Developer Portfolio locally
npm install
npm run dev
# Local URL: http://localhost:5173`,
  };

  const copySnippet = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = [
    { id: "python", label: "developer.py", icon: FileCode, color: "text-orange-400" },
    { id: "json", label: "profile.json", icon: Braces, color: "text-violet-400" },
    { id: "cpp", label: "system.cpp", icon: Cpu, color: "text-zinc-200" },
    { id: "bash", label: "run.sh", icon: TerminalIcon, color: "text-emerald-400" },
  ] as const;

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl obsidian-card border border-white/[0.1] overflow-hidden shadow-2xl"
        >
          {/* Titlebar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#121216] border-b border-white/[0.08] gap-3">
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: theme.primary }}
              />
              <span className="ml-2 text-xs font-mono text-zinc-400 hidden sm:inline">
                sai@obsidian: ~/portfolio
              </span>
            </div>

            <div className="flex items-center gap-1 overflow-x-auto">
              {tabs.map((tab) => {
                const TabIcon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors shrink-0 ${
                      isActive
                        ? "bg-white/[0.08] text-white border border-white/[0.1]"
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]"
                    }`}
                  >
                    <TabIcon className={`w-3.5 h-3.5 ${tab.color}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={copySnippet}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-zinc-300 hover:text-white border border-white/[0.08] transition-colors shrink-0"
              title="Copy code snippet"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden sm:inline text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Code Body */}
          <div className="p-5 sm:p-6 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed text-zinc-300 bg-[#09090b]">
            <pre className="selection:bg-orange-500/30 selection:text-orange-100">
              <code>{codeSnippets[activeTab]}</code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TerminalPreview;
