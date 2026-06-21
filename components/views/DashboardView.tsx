"use client";

import React, { useState, useEffect } from 'react';
import { useI18n } from '@/lib/i18n';
import { motion } from 'motion/react';
import { Activity, Server, CheckCircle, Clock } from 'lucide-react';

export default function DashboardView({ onNavigateTo }: { onNavigateTo?: (tab: string) => void }) {
  const { t } = useI18n();
  const [activeCell, setActiveCell] = useState({ row: 0, col: 0 });
  const [workflowStats, setWorkflowStats] = useState({ nodes: 0, connections: 0, hitl: 0, subworkflows: 0 });

  useEffect(() => {
    fetch('/workflows/hitl.json')
      .then(res => res.json())
      .then(data => {
         const nodesCount = data?.nodes?.length || 0;
         const connectionsCount = data?.connections ? Object.keys(data.connections).reduce((acc, key) => acc + Object.keys(data.connections[key]).length, 0) : 0;
         const hitlCount = data?.nodes?.filter((n: any) => n.type === 'n8n-nodes-base.wait' || n.name.includes('HITL')).length || 0;
         const triggersCount = data?.nodes?.filter((n: any) => n.type.toLowerCase().includes('trigger') || n.type.toLowerCase().includes('webhook')).length || 0;
         setWorkflowStats({ nodes: nodesCount, connections: connectionsCount, hitl: hitlCount, subworkflows: Math.max(0, triggersCount - 1) });
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCell(prev => {
        let nextCol = prev.col + 1;
        let nextRow = prev.row;
        if (nextCol >= 6) {
          nextCol = 0;
          nextRow = (prev.row + 1) % 5;
        }
        return { row: nextRow, col: nextCol };
      });
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: t.dashboard.activePipelines, value: workflowStats.nodes.toString(), trend: 'From hitl.json' },
    { label: t.dashboard.pendingApprovals, value: workflowStats.hitl.toString(), trend: 'Wait nodes' },
    { label: t.dashboard.subworkflows, value: workflowStats.subworkflows.toString(), trend: 'Workflow triggers' },
    { label: t.dashboard.successRate, value: workflowStats.connections.toString(), trend: 'Connections mapped' },
  ];

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.1,
          }
        }
      }}
      className="space-y-12"
    >
      <motion.header 
        variants={{
          hidden: { opacity: 0, y: 15 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
        }}
        className="space-y-4"
      >
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
           className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/50 border border-white/[0.08] shadow-sm mb-4"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
          <span className="text-[11px] font-medium tracking-wide text-zinc-300 uppercase">AI Social Media Engine</span>
        </motion.div>
        
        <h1 className="text-3xl font-medium tracking-tight text-zinc-100">{t.dashboard.title}</h1>
        <p className="text-zinc-400 text-[15px] max-w-xl leading-relaxed">{t.dashboard.subtitle}</p>
      </motion.header>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div 
            variants={{
              hidden: { opacity: 0, scale: 0.96 },
              visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
            }}
            key={i} 
            className="group bg-zinc-900/60 backdrop-blur-xl border border-white/[0.04] rounded-xl p-4 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#111111] hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] hover:border-white/[0.08] cursor-default relative overflow-hidden"
          >
            <motion.div 
              className="absolute -inset-1 bg-gradient-to-r from-zinc-500/0 via-zinc-400/5 to-zinc-500/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 pointer-events-none" 
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <p className="text-[10px] sm:text-[11px] font-semibold text-zinc-500 mb-2 uppercase tracking-widest relative z-10">{stat.label}</p>
            <div className="flex items-baseline space-x-2 sm:space-x-3 relative z-10">
              <motion.h3 
                initial={{ opacity: 0.8 }}
                whileHover={{ opacity: 1, scale: 1.05, originX: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="text-2xl sm:text-3xl font-medium text-zinc-100 tracking-tight"
              >
                {stat.value}
              </motion.h3>
              <span className="text-[10px] sm:text-xs font-medium text-zinc-500 group-hover:text-zinc-400 transition-colors whitespace-nowrap overflow-hidden text-ellipsis">{stat.trend}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Pipeline Map Container */}
      <motion.div 
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }
        }}
        className="bg-zinc-900/60 backdrop-blur-xl border border-white/[0.04] rounded-2xl p-8 py-10 transition-all duration-300 hover:bg-[#111111] hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] hover:border-white/[0.08] overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <div className="flex items-center justify-between mb-10 ml-4 border-b border-white/[0.04] pb-4 relative z-10">
          <h3 className="text-[11px] font-semibold tracking-widest text-zinc-500 uppercase">
            {t.dashboard.pipeline}
          </h3>
          <div className="flex gap-4">
             <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-zinc-700" />
               <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">{t.dashboard.status.pendingNode}</span>
             </div>
             <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-zinc-500" />
               <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">{t.dashboard.status.completedNode}</span>
             </div>
             <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-zinc-100 shadow-[0_0_8px_rgba(255,255,255,0.4)] animate-pulse" />
               <span className="text-[10px] text-zinc-300 uppercase tracking-widest font-semibold">{t.dashboard.status.activeNode}</span>
             </div>
          </div>
        </div>
        
        {/* Abstracted Pipeline Visualizer */}
        <div className="w-full overflow-x-auto pb-4" style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
          <div className="min-w-[700px] flex flex-col gap-6 relative px-4">
            {/* Column Headers */}
            <div className="flex items-center gap-4 pl-32 mb-2">
              {['STAGE 1', 'STAGE 2', 'STAGE 3', 'STAGE 4', 'STAGE 5', 'STAGE 6'].map((col, idx) => (
                <div key={idx} className="flex-1 text-center text-[10px] uppercase tracking-widest font-semibold text-zinc-500 relative">
                   {col}
                   {idx === activeCell.col && (
                     <motion.div layoutId="col-indicator" className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-zinc-400" />
                   )}
                </div>
              ))}
            </div>

            {[
              { id: 'A', name: 'PHASE A', subtitle: 'Data Intake' },
              { id: 'B', name: 'PHASE B', subtitle: 'Sofia' },
              { id: 'C', name: 'PHASE C', subtitle: 'Marcus' },
              { id: 'D', name: 'PHASE D', subtitle: 'Taylor' },
              { id: 'E', name: 'PHASE E', subtitle: 'Data Output' },
            ].map((row, rIdx) => (
               <div key={rIdx} className="flex items-center gap-4 relative group">
                <div className="absolute left-[130px] right-8 top-1/2 -translate-y-1/2 h-[2px] bg-zinc-900 rounded-full z-0 overflow-hidden">
                  {(activeCell.row > rIdx || (activeCell.row === rIdx && activeCell.col > 0)) && (
                    <motion.div 
                       className="absolute left-0 top-0 h-full bg-gradient-to-r from-zinc-700 via-zinc-500 to-zinc-300 shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                       initial={{ width: 0 }}
                       animate={{ width: activeCell.row > rIdx ? '100%' : `${(activeCell.col / 5) * 100}%` }}
                       transition={{ duration: 1.2, ease: 'linear' }}
                    />
                  )}
                </div>
                
                {/* Row Label */}
                <button 
                  onClick={() => {
                    window.location.hash = `stage-${row.id.toLowerCase()}`;
                    if (onNavigateTo) onNavigateTo('workflow');
                  }}
                  className="w-28 shrink-0 flex flex-col justify-center items-end text-right pr-2 border-r border-white/[0.04] focus:outline-none hover:opacity-80 transition-opacity cursor-pointer group/rowbtn"
                >
                  <span className={`text-[11px] font-bold tracking-wider uppercase transition-colors duration-300 ${activeCell.row === rIdx ? 'text-zinc-100 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]' : activeCell.row > rIdx ? 'text-[#10b981]' : 'text-zinc-500'} group-hover/rowbtn:text-zinc-300`}>{row.name}</span>
                  <span className={`text-[10px] font-medium tracking-wide transition-colors duration-300 mt-0.5 ${activeCell.row === rIdx ? 'text-zinc-400' : activeCell.row > rIdx ? 'text-[#10b981]/80' : 'text-zinc-600'} group-hover/rowbtn:text-zinc-400`}>{row.subtitle}</span>
                </button>

                {/* Nodes */}
                {[0, 1, 2, 3, 4, 5].map((cIdx) => {
                   let status: 'completed' | 'active' | 'pending' = 'pending';
                   if (rIdx < activeCell.row || (rIdx === activeCell.row && cIdx < activeCell.col)) {
                     status = 'completed';
                   } else if (rIdx === activeCell.row && cIdx === activeCell.col) {
                     status = 'active';
                   }

                   return (
                     <div key={cIdx} className="flex-1 flex justify-center z-10 shrink-0">
                       <GridNode status={status} />
                     </div>
                   );
                })}
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-zinc-400">
            {t.dashboard.exploreMapText}
          </p>
          <button 
            onClick={() => onNavigateTo?.('workflow')}
            className="shrink-0 px-4 py-2 text-[13px] font-medium text-zinc-100 bg-zinc-800 border border-white/[0.08] rounded-lg hover:bg-zinc-700 hover:border-zinc-500 transition-all shadow-sm focus:outline-none flex items-center gap-2"
          >
            <span>{t.dashboard.viewMapBtn}</span>
            <span className="text-zinc-500">→</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function GridNode({ status }: { status: 'completed' | 'active' | 'pending' }) {
  const getColors = () => {
    switch (status) {
      case 'completed': return 'bg-[#10b981]/10 border-[#10b981]/30 shadow-[0_0_20px_rgba(16,185,129,0.1)]';
      case 'active': return 'bg-zinc-900 border-zinc-500 shadow-[0_0_25px_rgba(255,255,255,0.15)] ring-[2px] ring-white/[0.05] scale-110';
      case 'pending': return 'bg-zinc-900/40 border-white/[0.04] opacity-70';
    }
  };

  return (
    <motion.div 
      layout
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center transition-all border duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] relative cursor-default ${getColors()}`}
    >
      {status === 'completed' && <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-[#10b981]" />}
      {status === 'active' && (
        <motion.div
           initial={{ rotate: -15, scale: 0.8 }}
           animate={{ rotate: 0, scale: 1 }}
           transition={{ type: "spring", stiffness: 300, damping: 10 }}
        >
          <Activity className="w-4 h-4 md:w-5 md:h-5 text-zinc-100" />
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-zinc-100 border-[1.5px] border-zinc-900 shadow-sm"></span>
          </span>
        </motion.div>
      )}
      {status === 'pending' && <div className="w-1.5 h-1.5 rounded-full bg-zinc-700" />}
    </motion.div>
  );
}

