import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, Terminal, RefreshCw, Cpu, User, HelpCircle, ArrowRight } from "lucide-react";
import { Message } from "../types";
import { SUGGESTED_QUESTIONS, PERSONAL_INFO } from "../data";

export default function AiAgentChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello! I am Sugumaran's personal AI Agent. I possess detailed context about his project (HealthMate), certifications, education at Dhanalakshmi Srinivasan, and expertise in Agentic AI and n8n workflows. Ask me anything!",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessageDetail: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessageDetail]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const payloadMessages = [...messages, userMessageDetail].map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages })
      });

      if (!res.ok) {
        throw new Error("Failed to contact the portfolio agent service.");
      }

      const data = await res.json();

      const assistantMessageDetail: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.text || "I was unable to find that detail. Ask me about Sugumaran's projects or skills!",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessageDetail]);
    } catch (err: any) {
      console.error(err);
      // Gracious fallback
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        role: "assistant",
        content: "I seem to be experiencing high network load, but I can tell you that Sugumaran is an expert in n8n orchestration! His primary project HealthMate integrates WhatsApp, LLMs, and alerts to assist patients and caregivers. Reach him at vmaran070@gmail.com to ask directly!",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePresetQuestion = (q: string) => {
    handleSendMessage(q);
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: "Chat history cleared. I am ready to answer more questions about Sugumaran T's technical capabilities!",
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col h-[520px] shadow-2xl relative overflow-hidden">
      {/* Top Banner */}
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center animate-pulse text-white">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-sans font-bold text-xs text-white">Ask Sugumaran's AI Agent</h4>
            <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              Online • Gemini-Powered Agent
            </span>
          </div>
        </div>
        <button
          onClick={clearChat}
          className="p-1.5 text-slate-500 hover:text-slate-300 hover:bg-slate-900 rounded-md transition-colors border border-transparent hover:border-slate-800 cursor-pointer"
          title="Reset Chat history"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Message Screen Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
        <p className="text-[10px] text-slate-500 text-center uppercase tracking-widest bg-slate-950/40 py-1 rounded-md border border-slate-900">
          Agent capabilities: Resume details, project architecture & expertise
        </p>

        <AnimatePresence initial={false}>
          {messages.map((m) => {
            const isModel = m.role === "assistant";
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex gap-2.5 ${isModel ? "justify-start" : "justify-end"}`}
              >
                {isModel && (
                  <div className="w-7 h-7 shrink-0 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/10">
                    <Terminal className="w-3.5 h-3.5" />
                  </div>
                )}
                
                <div
                  className={`max-w-[85%] rounded-xl p-3 text-xs leading-relaxed ${
                    isModel
                      ? "bg-slate-850 hover:bg-slate-800/90 text-slate-200 border border-slate-800/80"
                      : "bg-indigo-600 text-white shadow-lg shadow-indigo-600/15"
                  }`}
                >
                  <div className="whitespace-pre-line prose prose-invert max-w-none text-xs">
                    {m.content}
                  </div>
                  <span className={`block text-[8px] mt-1.5 ${isModel ? "text-slate-500" : "text-indigo-300"} text-right font-mono`}>
                    {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                {!isModel && (
                  <div className="w-7 h-7 shrink-0 rounded-md bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {isLoading && (
          <div className="flex gap-2.5 justify-start">
            <div className="w-7 h-7 shrink-0 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white animate-pulse">
              <Cpu className="w-3.5 h-3.5" />
            </div>
            <div className="bg-slate-850 border border-slate-800 text-slate-400 rounded-xl p-3 max-w-[80px] flex items-center justify-between">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Preset Question Chips */}
      <div className="p-3 bg-slate-950/60 border-t border-slate-850 space-y-1.5">
        <span className="text-[9px] text-slate-500 font-sans tracking-wide uppercase flex items-center gap-1 select-none">
          <HelpCircle className="w-3 h-3 text-cyan-400" />
          Suggested queries for the agent:
        </span>
        <div className="flex flex-wrap gap-1.5 overflow-x-auto max-h-[84px] py-1 no-scrollbar">
          {SUGGESTED_QUESTIONS.map((q, i) => (
            <button
              key={i}
              onClick={() => handlePresetQuestion(q)}
              disabled={isLoading}
              className="px-2.5 py-1 text-[10px] rounded-full border border-slate-800 text-slate-300 bg-slate-900 hover:bg-slate-800 hover:text-white hover:border-indigo-500 transition-all cursor-pointer whitespace-nowrap active:scale-95 disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputMessage);
        }}
        className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2 items-center"
      >
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Ask Sugumaran's agent relative questions..."
          disabled={isLoading}
          className="flex-1 bg-slate-900 border border-slate-800 rounded-xl text-xs px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 disabled:opacity-50 font-sans"
        />
        <button
          type="submit"
          disabled={!inputMessage.trim() || isLoading}
          className="w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-indigo-500/15 shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
