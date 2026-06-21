"use client";

import React, { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Check, X, Edit2, Terminal, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function HITLView() {
  const { t } = useI18n();
  const [items, setItems] = useState([1]); // Simulate one pending item

  const removePendingItem = () => {
    setItems([]);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-12 pt-4">
      <header className="space-y-3">
        <h1 className="text-3xl font-medium tracking-tight text-zinc-100">{t.hitl.title}</h1>
        <p className="text-zinc-400 text-sm max-w-lg leading-relaxed">{t.hitl.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content Area: The Approval Feed */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="popLayout">
            {items.map(item => (
              <motion.div 
                key={item}
                initial={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: -48, transition: { duration: 0.5, ease: "easeOut" } }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="bg-black/40 backdrop-blur-xl border border-white/[0.04] rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.6)] overflow-hidden flex flex-col transition-all duration-300 hover:bg-[#0a0a0a] hover:border-white/[0.08]"
              >
                <div className="px-8 py-6 border-b border-white/[0.04] flex items-center justify-between bg-zinc-900/40">
                  <div className="flex items-center gap-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                    <h3 className="text-[13px] font-semibold text-zinc-100">
                      {t.hitl.feedTile} <span className="font-semibold px-2 py-0.5 rounded-[6px] bg-zinc-900 border border-white/[0.08] shadow-[0_2px_4px_rgba(0,0,0,0.2)] ml-1 text-xs">Acme Corp</span>
                    </h3>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-zinc-500">ID: N8N-9021</span>
                </div>
                
                <div className="p-8">
                  <div className="prose prose-sm max-w-none">
                    <p className="text-[13px] text-zinc-400 leading-relaxed italic border-l-[3px] border-zinc-600 pl-4 py-1 bg-zinc-900/50 rounded-r-[12px] pr-4">
                      {t.hitl.mockContent}
                    </p>
                    <div className="mt-8 bg-zinc-900/80 rounded-2xl p-8 border border-white/[0.04] shadow-[0_2px_8px_rgba(0,0,0,0.2)] font-serif text-zinc-300 leading-relaxed transition-all duration-300 hover:shadow-[0_8px_20px_rgba(0,0,0,0.4)] hover:border-white/[0.08]">
                      <h4 className="text-xl font-medium mb-4 text-zinc-100 tracking-tight font-sans">The Future of AI Architecture in Enterprise Applications</h4>
                      <p className="mb-4 text-[15px] text-zinc-400 font-sans">As we move beyond simple chatbot wrappers, the foundational layer of generative logic is shifting towards deterministic orchestration paradigms. By coupling robust, traditional data pipelines (like n8n) with highly specialized, decoupled LLM agent workflows, engineering teams can guarantee higher reliability and drastically lower hallucination footprints.</p>
                      <p className="text-[15px] text-zinc-400 font-sans">This hybrid approach ensures that Human-in-The-Loop (HITL) checkpoints serve as genuine quality gates rather than mere guardrails.</p>
                    </div>
                  </div>
                </div>

                <div className="px-8 py-5 border-t border-white/[0.04] bg-zinc-900/50 flex items-center gap-3 justify-end rounded-b-[2rem]">
                  <button onClick={removePendingItem} className="px-5 py-2.5 text-[13px] font-medium text-zinc-300 bg-zinc-900 border border-white/[0.08] rounded-[14px] hover:bg-zinc-800 hover:border-zinc-500 hover:text-zinc-100 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus:ring-2 focus:ring-zinc-600 outline-none flex items-center gap-2">
                    <Edit2 className="w-3.5 h-3.5" />
                    {t.hitl.edit}
                  </button>
                  <button onClick={removePendingItem} className="px-5 py-2.5 text-[13px] font-medium text-red-400 bg-zinc-900 border border-white/[0.08] hover:border-red-500/50 rounded-[14px] hover:bg-red-500/10 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus:ring-2 focus:ring-red-500/30 outline-none flex items-center gap-2">
                    <X className="w-4 h-4" />
                    {t.hitl.reject}
                  </button>
                  <button onClick={removePendingItem} className="px-6 py-2.5 text-[13px] font-medium text-zinc-900 bg-zinc-100 rounded-[14px] hover:bg-white shadow-[0_2px_15px_rgba(255,255,255,0.1)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-[0_8px_25px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 active:scale-[0.98] outline-none flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    {t.hitl.approve}
                  </button>
                </div>
              </motion.div>
            ))}
            
            {items.length === 0 && (
              <motion.div 
                key="empty-state"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
                className="bg-transparent border border-dashed border-zinc-700 rounded-[2rem] p-16 flex flex-col items-center justify-center text-center"
              >
                <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center mb-6 shadow-[0_2px_8px_rgba(0,0,0,0.4)] border border-white/[0.08]">
                  <Check className="w-6 h-6 text-[#10b981]" />
                </div>
                <h3 className="text-base font-medium text-zinc-100 mb-2 tracking-tight">All Caught Up</h3>
                <p className="text-[13px] text-zinc-500">There are no pending approvals in the queue.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar Log Feed */}
        <div className="space-y-4">
           <div className="bg-zinc-950 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.6)] p-8 border border-white/[0.04] h-[80vh] flex flex-col">
             <h3 className="text-[10px] font-semibold tracking-widest text-zinc-500 uppercase flex items-center gap-2 mb-8">
               <Terminal className="w-4 h-4 text-zinc-400" />
               {t.hitl.logs}
             </h3>
             <div className="flex-1 overflow-y-auto space-y-3.5 font-mono text-[11px] font-medium tracking-tight">
                <LogLine text="SYS_BOOT: Initializing orchestrator" index={1} />
                <LogLine text="NODE_RECV: Payload accepted from inbound webhook" index={2} />
                <LogLine text="EVAL: Route -> Article Generation Protocol" index={3} />
                <LogLine text="SUB_WK: Triggered Strategy Engine" type="success" index={4} />
                <LogLine text={t.hitl.logPerf} type="success" index={5} />
                <LogLine text={t.hitl.logErr} type="success" index={6} />
                <LogLine text="PENDING: Awaiting HITL user interaction" warn index={7} />
                {items.length === 0 && (
                  <motion.div 
                     initial={{ opacity: 0, height: 0 }} 
                     animate={{ opacity: 1, height: 'auto' }} 
                     className="pt-2"
                  >
                    <LogLine text="OP_ACTION: Payload approved" type="success" index={0} />
                    <LogLine text="SYS: Resuming pipeline..." type="info" index={1} />
                  </motion.div>
                )}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function LogLine({ text, type = 'info', warn, index = 0 }: { text: string, type?: 'info' | 'success' | 'warn' | 'error', warn?: boolean, index?: number }) {
  const getColors = () => {
    if (warn) return 'text-[#fbbf24]';
    switch (type) {
      case 'success': return 'text-[#10b981]';
      case 'warn': return 'text-[#fbbf24]';
      case 'error': return 'text-[#ef4444]';
      default: return 'text-zinc-500';
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: -5 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.2 }}
      className="flex gap-3 opacity-80 transition-all duration-200 hover:opacity-100 py-0.5 group"
    >
      <span className="text-zinc-600 shrink-0 group-hover:text-zinc-500 transition-colors">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
      <span className={`${getColors()} break-all`}>{text}</span>
    </motion.div>
  )
}
