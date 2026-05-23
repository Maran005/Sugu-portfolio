import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquareText, Workflow, Brain, BellRing, Play, CheckCircle2, ChevronRight, Activity, AlertCircle } from "lucide-react";

interface Scenario {
  name: string;
  description: string;
  symptom: string;
  steps: {
    status: string;
    result: string;
    action: string;
  }[];
}

const SCENARIOS: Scenario[] = [
  {
    name: "Mild Seasonal Cold Triage",
    description: "Evaluates standard mild symptoms and provides offline recovery recommendations.",
    symptom: "I have a blocked nose and a light dry cough, starting yesterday. No difficulty breathing.",
    steps: [
      {
        status: "Inbound Message Received",
        result: "WhatsApp Webhook parsed by n8n",
        action: "Extracted: Symptoms (cold, dry cough), severity cues (none apparent)."
      },
      {
        status: "Clinical Knowledge RAG Query",
        result: "RAG fetched mild cold treatment guidelines",
        action: "Retrieved non-prescription support info safely aligned with core data guidelines."
      },
      {
        status: "Gemini Analysis",
        result: "Clinical classification: Severity - Green (Low)",
        action: "Formulates reply: suggest rest, fluids, hydration. Instruct user to monitor for key breathing changes."
      },
      {
        status: "Action & Automated Dispatch",
        result: "Response routed instantly back to User via WhatsApp",
        action: "Message successfully delivered. Patient monitored. No caregiver alert triggered."
      }
    ]
  },
  {
    name: "Severe Respiratory Distress Alert",
    description: "Evaluates severe critical symptoms, triggering emergency notifications and immediate medical support protocols.",
    symptom: "My elderly father is experiencing sharp chest pain and high fever. He is struggling to catch his breath.",
    steps: [
      {
        status: "Inbound Message Received",
        result: "WhatsApp Webhook parsed by n8n",
        action: "Extracted: Patient (elderly father), symptoms (chest pain, high fever, dyspnea)."
      },
      {
        status: "Core Safety Logic Analysis",
        result: "Critical flags detected in message text",
        action: "Prioritized speed. System immediately skips standard informational paths to trigger emergency safety node."
      },
      {
        status: "Gemini Clinical Verdict",
        result: "Clinical classification: Severity - Red (Critical)",
        action: "Formulates emergency advisory: Advise looking out for severe oxygen drops, dial medical emergency."
      },
      {
        status: "Notification Orchestration",
        result: "Twin alert sent: User + Primary Caregiver SMS dispatched",
        action: "n8n executes split parallel workflow: 1) WhatsApp warning response. 2) Caregiver emergency phone alert with geographic coordinates."
      }
    ]
  }
];

export default function ProjectVisualizer() {
  const [activeScenario, setActiveScenario] = useState<number>(0);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const startSimulation = () => {
    setIsRunning(true);
    setCurrentStep(0);
    
    // Simulate steps progress sequentially
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < 3) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setIsRunning(false);
          return 3;
        }
      });
    }, 2800);
  };

  const resetSimulation = () => {
    setCurrentStep(-1);
    setIsRunning(false);
  };

  const selectScenario = (idx: number) => {
    setActiveScenario(idx);
    resetSimulation();
  };

  const stepsDetails = [
    { icon: MessageSquareText, label: "WhatsApp Input", color: "from-blue-500 to-cyan-500" },
    { icon: Workflow, label: "n8n Workflow", color: "from-orange-500 to-amber-500" },
    { icon: Brain, label: "AI Oracle (Gemini)", color: "from-indigo-500 to-purple-500" },
    { icon: BellRing, label: "Caregiver & User SMS", color: "from-emerald-500 to-teal-500" }
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl" />

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-6 h-6 text-cyan-400" />
            HealthMate Live Workflow Sandbox
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Experience how Sugumaran's n8n orchestration routes and evaluates healthcare queries dynamically.
          </p>
        </div>
        <div className="flex gap-2">
          {SCENARIOS.map((sc, i) => (
            <button
              key={i}
              onClick={() => selectScenario(i)}
              disabled={isRunning}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                activeScenario === i
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-750 hover:text-slate-200"
              } disabled:opacity-50`}
            >
              {sc.name.split(" ")[0]} Triage
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Input & Scenario Details */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
            <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 block mb-1">Active Scenario</span>
            <h4 className="font-sans font-bold text-base text-slate-100">{SCENARIOS[activeScenario].name}</h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">{SCENARIOS[activeScenario].description}</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1 mb-2">
              <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
              Incoming Patient Message
            </span>
            <div className="bg-slate-900 border border-slate-750 p-3 rounded-lg text-xs text-slate-300 italic relative font-mono leading-relaxed">
              "{SCENARIOS[activeScenario].symptom}"
              <div className="absolute bottom-2 right-2 flex items-center gap-1 text-[8px] uppercase tracking-widest text-slate-500 font-sans">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                WhatsApp API Inbound
              </div>
            </div>
          </div>

          {/* Action trigger button */}
          <div className="pt-2">
            {!isRunning && currentStep === -1 ? (
              <button
                onClick={startSimulation}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-medium text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 active:scale-98 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4" /> Run Execution Pipeline
              </button>
            ) : (
              <button
                onClick={resetSimulation}
                className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 font-medium text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                Reset Pipeline Simulation
              </button>
            )}
          </div>
        </div>

        {/* Right Sandbox Pipeline Visualization */}
        <div className="lg:col-span-8 flex flex-col justify-between">
          <div className="grid grid-cols-4 gap-2 relative">
            {/* Horizontal progress bar */}
            <div className="absolute top-6 left-12 right-12 h-0.5 bg-slate-800 -z-0">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-1000"
                style={{ width: `${currentStep >= 0 ? (currentStep / 3) * 100 : 0}%` }}
              />
            </div>

            {stepsDetails.map((step, idx) => {
              const Icon = step.icon;
              const isActive = currentStep >= idx;
              const isCurrent = currentStep === idx;

              return (
                <div key={idx} className="flex flex-col items-center text-center z-10">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isCurrent
                        ? `bg-gradient-to-r ${step.color} text-white scale-110 shadow-lg shadow-slate-950 ring-4 ring-cyan-500/30`
                        : isActive
                        ? "bg-slate-850 text-emerald-400 border border-emerald-500/50"
                        : "bg-slate-950 text-slate-600 border border-slate-800"
                    }`}
                  >
                    {isActive && !isCurrent ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>
                  <span
                    className={`text-[9px] font-mono mt-2 font-medium tracking-wide leading-tight px-1 ${
                      isCurrent ? "text-cyan-400" : isActive ? "text-emerald-400" : "text-slate-500"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Active Step Details Terminal Display */}
          <div className="mt-6 bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-xs overflow-hidden min-h-[140px] flex flex-col justify-between">
            <div className="flex items-center justify-between pb-2 border-b border-slate-900/60 pb-2">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                n8n Node Execution Monitor
              </span>
              <span className="text-[9px] text-indigo-400">
                {currentStep === -1
                  ? "SYSTEM IDLE"
                  : isRunning
                  ? `NODE ${currentStep + 1}/4 PROCESSING`
                  : "SIMULATION COMPLETE"}
              </span>
            </div>

            <div className="flex-1 py-3 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {currentStep === -1 ? (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-slate-500 text-center italic text-xs"
                  >
                    Click "Run Execution Pipeline" to start testing HealthMate orchestrations.
                  </motion.div>
                ) : (
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">▶ [SUCCESS]</span>
                      <span className="text-slate-200 font-sans font-semibold text-sm">
                        {SCENARIOS[activeScenario].steps[currentStep].status}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500">Output Payload:</span>{" "}
                      <span className="text-cyan-400">
                        {SCENARIOS[activeScenario].steps[currentStep].result}
                      </span>
                    </div>
                    <div className="text-slate-400 text-xs mt-1 leading-relaxed font-sans">
                      {SCENARIOS[activeScenario].steps[currentStep].action}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Simulated Live Alert trigger visual indicator */}
            {currentStep === 3 && activeScenario === 1 && (
              <div className="bg-red-950/40 border border-red-900/50 p-2.5 rounded-lg flex items-center gap-2 animate-pulse">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span className="text-red-300 text-[10px] font-sans">
                  <strong>CRITICAL ALARM DISPATCHED:</strong> SMS caregiver message sent with maps routing link. Hospital emergency routing locked.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
