"use client";

import { useState, useRef, useEffect } from "react";

export default function TerminalContent() {
  const [history, setHistory] = useState<string[]>([
    "Last login: " + new Date().toLocaleString(),
    "guest@macOS ~ %",
  ]);
  const [currentCommand, setCurrentCommand] = useState("");
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim();
    let output = "";

    switch (trimmedCmd) {
      case "help":
        output = "Available commands:\n  help - Show this help message\n  clear - Clear terminal\n  date - Show current date\n  whoami - Show current user\n  ls - List directory contents\n  pwd - Print working directory\n  echo [text] - Print text";
        break;
      case "clear":
        setHistory(["guest@macOS ~ %"]);
        setCurrentCommand("");
        return;
      case "date":
        output = new Date().toString();
        break;
      case "whoami":
        output = "guest";
        break;
      case "ls":
        output = "Applications  Documents  Downloads  Desktop  Pictures  Music  Movies";
        break;
      case "pwd":
        output = "/Users/guest";
        break;
      case "":
        break;
      default:
        if (trimmedCmd.startsWith("echo ")) {
          output = trimmedCmd.substring(5);
        } else {
          output = `zsh: command not found: ${trimmedCmd}`;
        }
    }

    setHistory([
      ...history,
      currentCommand,
      output,
      "guest@macOS ~ %",
    ]);
    setCurrentCommand("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(currentCommand);
    }
  };

  return (
    <div
      ref={terminalRef}
      className="h-full bg-black text-green-400 font-mono text-sm p-4 overflow-y-auto"
      onClick={() => document.getElementById("terminal-input")?.focus()}
    >
      {history.map((line, idx) => (
        <div key={idx} className="whitespace-pre-wrap">
          {line}
        </div>
      ))}
      <div className="flex items-center">
        <input
          id="terminal-input"
          type="text"
          value={currentCommand}
          onChange={(e) => setCurrentCommand(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none text-green-400"
          autoFocus
          spellCheck={false}
        />
        <span className="animate-pulse">▊</span>
      </div>
    </div>
  );
}
