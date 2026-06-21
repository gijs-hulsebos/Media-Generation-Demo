"use client";

import React, { useState, useEffect } from 'react';
import { useI18n } from '@/lib/i18n';
import { 
  Zap, FileSpreadsheet, Code2, Globe, Bot, BrainCircuit, Brackets, 
  Hourglass, Share2, Send, Activity, Terminal, Network, Search, PenTool, LayoutTemplate, Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PHASES = [
  {
    id: 'A',
    code: 'PHASE A',
    title: 'Data Intake',
    color: 'fuchsia',
    icon: Database,
    stages: [
      { phase: 'Trigger', label: 'Brief Intake Form', icon: Zap },
      { phase: 'Transform', label: 'Brand & Brief Config', icon: Code2 },
      { phase: 'Update', label: 'Append Row & Route to Sofia', icon: FileSpreadsheet }
    ]
  },
  {
    id: 'B',
    code: 'PHASE B',
    title: 'Sofia',
    subtitle: 'Research Agent',
    color: 'emerald',
    icon: Search,
    stages: [
      { phase: 'Trigger', label: 'Sofia Sheet Trigger', icon: Zap },
      { phase: 'Agent', label: 'Research LLM & Parser', icon: Bot },
      { phase: 'Validation', label: 'HITL Verification', icon: Hourglass },
      { phase: 'Routing', label: 'Merge & Set Angles', icon: Network },
      { phase: 'Update', label: 'Trigger Marcus', icon: Globe }
    ]
  },
  {
    id: 'C',
    code: 'PHASE C',
    title: 'Marcus',
    subtitle: 'Creative Agent',
    color: 'amber',
    icon: PenTool,
    stages: [
      { phase: 'Trigger', label: 'Marcus Sheet Trigger', icon: Zap },
      { phase: 'Agent/Gen', label: 'Creative LLM & Image Gen', icon: Bot },
      { phase: 'Validation', label: 'HITL Verification', icon: Hourglass },
      { phase: 'Routing', label: 'Merge Media', icon: Network },
      { phase: 'Update', label: 'Trigger Taylor', icon: Globe }
    ]
  },
  {
    id: 'D',
    code: 'PHASE D',
    title: 'Taylor',
    subtitle: 'Review Agent',
    color: 'blue',
    icon: Search,
    stages: [
      { phase: 'Trigger', label: 'Taylor Sheet Trigger', icon: Zap },
      { phase: 'Agent', label: 'Review LLM', icon: Bot },
      { phase: 'Validation', label: 'HITL Verification', icon: Hourglass },
      { phase: 'Routing', label: 'Approve or Reject', icon: Network },
      { phase: 'Update', label: 'Trigger Output Webhook', icon: Globe }
    ]
  },
  {
    id: 'E',
    code: 'PHASE E',
    title: 'Data Output',
    color: 'orange',
    icon: Share2,
    stages: [
      { phase: 'Trigger', label: 'Output Webhook', icon: Zap },
      { phase: 'Transform', label: 'Format for Platforms', icon: Code2 },
      { phase: 'Post', label: 'Distribute Content (Socials)', icon: Send }
    ]
  }
];

const COLOR_MAP = {
  fuchsia: { bg: 'bg-fuchsia-500/10', border: 'border-fuchsia-500/20', text: 'text-fuchsia-400' },
  emerald: { bg: 'bg-[#10b981]/10', border: 'border-[#10b981]/20', text: 'text-[#10b981]' },
  amber: { bg: 'bg-amber-500/10', border: 'border-amber-500/20', text: 'text-amber-400' },
  blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400' },
  orange: { bg: 'bg-orange-500/10', border: 'border-orange-500/20', text: 'text-orange-400' }
};

function Database({ className }: { className?: string }) {
  return <Layers className={className} />; // Fallback icon
}

export default function PlanningView() {
  const { t } = useI18n();

  return (
    <div className="max-w-screen-2xl mx-auto space-y-12 pb-12 pt-4 flex flex-col min-h-[calc(100vh-120px)] overflow-x-hidden">
      <header className="space-y-3 shrink-0 px-4 xl:px-0">
        <h1 className="text-3xl font-medium tracking-tight text-zinc-100 uppercase tracking-widest">{t.planning.title}</h1>
        <p className="text-zinc-400 text-sm max-w-2xl leading-relaxed">{t.planning.subtitle}</p>
      </header>

      {/* Embedded Official Workflow Block */}
      <div className="mx-4 xl:mx-0 relative bg-zinc-900/40 backdrop-blur-xl border border-white/[0.04] rounded-2xl md:rounded-[2rem] shadow-[0_8px_40px_rgb(0,0,0,0.6)] flex flex-col overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20" />
        
        <div className="px-6 py-4 border-b border-white/[0.04] flex items-center justify-between bg-zinc-950/50">
           <h3 className="text-[11px] font-semibold tracking-widest text-zinc-400 uppercase flex items-center gap-2">
             <Network className="w-3.5 h-3.5" />
             Official Architecture (Embedded)
           </h3>
           <div className="flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-[#10b981] shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
             <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-semibold">Live Source</span>
           </div>
        </div>
        
        <div className="w-full aspect-[21/9] md:aspect-[24/9] bg-zinc-950/80 relative flex items-center justify-center p-8 overflow-hidden group">
           {/* Decorative blurred backdrop mimicking the visual overview */}
           <div className="absolute inset-0 flex">
             <div className="flex-1 bg-fuchsia-500/5 blur-3xl" />
             <div className="flex-1 bg-emerald-500/5 blur-3xl" />
             <div className="flex-1 bg-amber-500/5 blur-3xl" />
             <div className="flex-1 bg-blue-500/5 blur-3xl" />
             <div className="flex-1 bg-orange-500/5 blur-3xl" />
           </div>

           <div className="relative z-10 w-full h-full border border-white/[0.04] rounded-xl bg-black/40 backdrop-blur-md flex items-center justify-center shadow-2xl">
              <div className="text-center space-y-4">
                <LayoutTemplate className="w-10 h-10 text-zinc-600 mx-auto group-hover:text-zinc-500 transition-colors" />
                <p className="text-[12px] font-medium tracking-widest uppercase text-zinc-500 group-hover:text-zinc-400 transition-colors">Interactive n8n Canvas Rendered Extraneously</p>
              </div>
           </div>
        </div>
      </div>

      {/* Streamlined Subworkflows Map */}
      <div className="mx-4 xl:mx-0 flex flex-col gap-6">
         <div className="px-2">
           <h3 className="text-[11px] font-semibold tracking-widest text-[#10b981]/80 uppercase flex items-center gap-2">
             <Activity className="w-4 h-4" />
             Streamlined Pipeline Phases
           </h3>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-6 relative">
            {PHASES.map((phase, idx) => (
              <div key={phase.id} className="bg-zinc-900/40 backdrop-blur-xl border border-white/[0.04] rounded-[1.5rem] p-6 flex flex-col relative overflow-hidden transition-all duration-500 hover:bg-zinc-900/60 hover:border-white/[0.08] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] group">
                 
                 {/* Top Label */}
                 <div className="flex items-center gap-3 border-b border-white/[0.04] pb-5 mb-5 relative z-10">
                    <div className={`w-8 h-8 rounded-lg ${COLOR_MAP[phase.color as keyof typeof COLOR_MAP].bg} ${COLOR_MAP[phase.color as keyof typeof COLOR_MAP].border} border flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-110`}>
                       <phase.icon className={`w-4 h-4 ${COLOR_MAP[phase.color as keyof typeof COLOR_MAP].text}`} />
                    </div>
                    <div className="flex flex-col">
                       <span className={`text-[9px] uppercase tracking-widest font-bold ${COLOR_MAP[phase.color as keyof typeof COLOR_MAP].text}`}>{phase.code}</span>
                       <span className="text-[14px] font-semibold tracking-wide text-zinc-100">{phase.title}</span>
                       {phase.subtitle && <span className="text-[10px] uppercase font-medium text-zinc-500 tracking-wider mt-0.5">{phase.subtitle}</span>}
                    </div>
                 </div>

                 {/* Stages */}
                 <div className="flex flex-col gap-4 relative z-10 flex-1">
                    {phase.stages.map((stage, sIdx) => (
                      <div key={sIdx} className="flex gap-3 items-start group/stage">
                         <div className="flex flex-col items-center gap-1 mt-0.5">
                            <div className="w-5 h-5 rounded-md bg-zinc-950 border border-white/[0.06] flex items-center justify-center shrink-0 transition-colors duration-300 group-hover/stage:border-zinc-500">
                               <stage.icon className="w-2.5 h-2.5 text-zinc-500 group-hover/stage:text-zinc-300" />
                            </div>
                            {sIdx !== phase.stages.length - 1 && (
                               <div className="w-[1px] h-4 bg-white/[0.04] group-hover/stage:bg-white/[0.1] transition-colors" />
                            )}
                         </div>
                         <div className="flex flex-col pt-0.5">
                            <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest leading-none mb-1 group-hover/stage:text-zinc-400 transition-colors">{stage.phase}</span>
                            <span className="text-[11px] text-zinc-300 font-medium leading-snug group-hover/stage:text-zinc-100 transition-colors">{stage.label}</span>
                         </div>
                      </div>
                    ))}
                 </div>

                 {/* Decorative background glow */}
                 <div className={`absolute bottom-[-10%] right-[-10%] w-[120px] h-[120px] ${COLOR_MAP[phase.color as keyof typeof COLOR_MAP].bg} blur-[60px] pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity duration-700`} />
              </div>
            ))}
         </div>
      </div>

    </div>
  );
}
