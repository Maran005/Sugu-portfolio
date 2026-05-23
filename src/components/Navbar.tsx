import { motion } from "motion/react";
import { Cpu, Terminal, Sparkles, Mail, Github, Linkedin, Smartphone } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Navbar() {
  const currentUtcTime = "09:46:00"; // Let's show a dynamic-friendly clock indicator or steady time

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/15">
              <Cpu className="w-5 h-5 animate-pulse" />
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-slate-950" />
            </div>
            <div>
              <span className="font-sans font-bold text-lg tracking-tight text-white block">
                {PERSONAL_INFO.name}
              </span>
              <span className="font-mono text-[10px] text-indigo-400 tracking-wider uppercase flex items-center gap-1">
                <Terminal className="w-3 h-3" />
                {PERSONAL_INFO.title}
              </span>
            </div>
          </div>

          {/* Quick contact shortcuts */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 rounded-lg transition-colors border border-transparent hover:border-slate-800"
              title="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-slate-900 rounded-lg transition-colors border border-transparent hover:border-slate-800"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-slate-900 rounded-lg transition-colors border border-transparent hover:border-slate-800"
              title="Email Contact"
            >
              <Mail className="w-5 h-5" />
            </a>
            <div className="hidden sm:flex items-center gap-2 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-mono text-[11px] text-slate-300">Agentic Engine: Live</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
