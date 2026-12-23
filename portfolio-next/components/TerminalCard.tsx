"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { profile, projects } from "@/data/portfolio";

interface LogEntry {
  id: number;
  command?: string;
  output: string;
}

const INITIAL_LOGS: LogEntry[] = [
  {
    id: 1,
    output: `Welcome to ${profile.brand} shell. Type "help" or click a chip below.`,
  },
];

export function TerminalCard() {
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [logs]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setLogs([]);
      return;
    }

    let output = "";
    switch (cmd) {
      case "help":
        output = "Commands: about | projects | skills | contact | github | clear";
        break;
      case "about":
        output = `${profile.name} — ${profile.role}. Building 14+ SaaS, AI & native mobile apps.`;
        break;
      case "projects":
        output = projects
          .slice(0, 5)
          .map((p) => `• ${p.title} (${p.category})`)
          .join("\n");
        break;
      case "skills":
        output = "TS, Python, Kotlin, Dart | React, Next.js, Flutter | FastAPI, Node, Firebase | Gemini & RAG";
        break;
      case "contact":
        output = `Email: ${profile.email}\nGitHub: ${profile.github}`;
        break;
      case "github":
        output = `Handle: @${profile.handle} | 31+ Public Repos | 15+ Stars | Active Streak`;
        break;
      default:
        output = `Command not found: "${cmd}". Try "help".`;
    }

    setLogs((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), command: raw.trim(), output },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const trimmed = input.trim();
      if (trimmed) {
        setHistory((prev) => [...prev, trimmed]);
        setHistoryIdx(-1);
        runCommand(trimmed);
      }
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx !== -1) {
        const nextIdx = historyIdx + 1;
        if (nextIdx >= history.length) {
          setHistoryIdx(-1);
          setInput("");
        } else {
          setHistoryIdx(nextIdx);
          setInput(history[nextIdx]);
        }
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 text-slate-200 shadow-sm"
    >
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/70 px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </div>
        <span className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
          <TerminalIcon className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
          guest@rupam852:~
        </span>
        <div className="flex gap-1">
          {(["projects", "skills", "clear"] as const).map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                runCommand(chip);
              }}
              className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-cyan-300 transition hover:bg-slate-700 cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Output Area */}
      <div
        ref={outputRef}
        className="flex-1 space-y-2 overflow-y-auto p-4 font-mono text-xs leading-relaxed min-h-[170px] max-h-[220px]"
      >
        {logs.map((entry) => (
          <div key={entry.id} className="space-y-1">
            {entry.command && (
              <div className="flex items-center gap-2 text-emerald-400">
                <span>$</span>
                <span className="text-slate-100">{entry.command}</span>
              </div>
            )}
            <pre className="whitespace-pre-wrap font-mono text-slate-300">
              {entry.output}
            </pre>
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <div className="flex items-center gap-2 border-t border-slate-800/80 bg-slate-900/50 px-4 py-2.5 font-mono text-xs">
        <span className="text-cyan-400">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Terminal command input"
          placeholder="Type help, about, projects..."
          className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
        />
      </div>
    </div>
  );
}
