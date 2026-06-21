"use client";

import React, { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { motion, AnimatePresence } from 'motion/react';
import DashboardView from '@/components/views/DashboardView';
import FormView from '@/components/views/FormView';
import WorkflowView from '@/components/views/WorkflowView';
import HITLView from '@/components/views/HITLView';
import AboutView from '@/components/views/AboutView';

const tabs = [
  { id: 'dashboard', label: 'Overview' },
  { id: 'form', label: 'Ingestion' },
  { id: 'workflow', label: 'Workflow Map' },
  { id: 'hitl', label: 'HITL Review' },
  { id: 'about', label: 'About' },
] as const;

type TabId = typeof tabs[number]['id'];

export default function App() {
  const { t, language, setLanguage } = useI18n();
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');

  return (
    <div className="flex flex-col min-h-screen font-sans selection:bg-zinc-800 selection:text-zinc-100 bg-[#0a0a0a] relative">
      <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-zinc-800/30 blur-[120px] rounded-full mix-blend-screen" />
         <div className="absolute top-[20%] right-[-10%] w-[30%] h-[50%] bg-[#10b981]/[0.02] blur-[120px] rounded-full mix-blend-screen" />
         <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-zinc-800/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>
      {/* Sticky Floating Header */}
      <div className="sticky top-4 z-[100] w-full px-4 sm:px-6 flex justify-center pointer-events-none">
        <motion.header 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="pointer-events-auto w-full max-w-5xl bg-zinc-950/40 backdrop-blur-xl border border-white/[0.05] shadow-[0_8px_30px_rgba(0,0,0,0.5)] rounded-full h-14 flex items-center justify-between px-6"
        >
          <div className="flex items-center w-full justify-between">
          <div className="flex items-center space-x-8">
            <button onClick={() => setActiveTab('dashboard')} className="group flex items-center space-x-3 focus:outline-none">
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className="w-6 h-6 rounded-lg bg-zinc-100 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.2)] group-hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] relative"
              >
                <div className="w-2 h-2 bg-zinc-900 rounded-full" />
                <motion.div 
                   className="absolute inset-0 border border-zinc-500 rounded-lg"
                   initial={{ opacity: 0, scale: 0.8 }}
                   whileHover={{ opacity: 1, scale: 1.4 }}
                   transition={{ duration: 0.4 }}
                />
              </motion.div>
              <span className="font-semibold text-zinc-100 tracking-tight text-[13px] uppercase group-hover:text-white transition-colors">MediaGen</span>
            </button>
            
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-1">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className="relative px-4 py-2 text-[13px] font-medium transition-colors duration-300 group focus:outline-none"
                  >
                    {/* @ts-ignore */}
                    <span className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-zinc-100' : 'text-zinc-500 group-hover:text-zinc-300'}`}>
                       {t.nav[tab.id as keyof typeof t.nav] || (tab.id === 'workflow' ? t.nav.workflow : tab.id)}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTabBadge"
                        className="absolute inset-0 bg-zinc-800/60 border border-zinc-600/30 shadow-[0_0_15px_rgba(255,255,255,0.05)] rounded-lg backdrop-blur-sm"
                        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      />
                    )}
                    {!isActive && (
                      <motion.div
                         className="absolute inset-0 bg-zinc-800/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
             {/* Language Switcher */}
             <div className="relative flex items-center bg-zinc-900/50 p-1 rounded-full border border-white/[0.04] group hover:border-white/[0.08] transition-colors shadow-sm">
                <button
                  onClick={() => setLanguage('en')}
                  className={`relative z-10 px-3 py-1 text-[11px] font-semibold tracking-wider transition-colors duration-300 ${language === 'en' ? 'text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('nl')}
                  className={`relative z-10 px-3 py-1 text-[11px] font-semibold tracking-wider transition-colors duration-300 ${language === 'nl' ? 'text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  NL
                </button>
                <motion.div
                  className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-zinc-800 rounded-full shadow-[0_1px_8px_rgba(0,0,0,0.5)] border border-white/[0.08]"
                  animate={{ left: language === 'en' ? 4 : 'calc(50%)' }}
                  transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                />
             </div>

             {/* Mobile Menu Select */}
             <select 
              value={activeTab} 
              onChange={(e) => setActiveTab(e.target.value as TabId)}
              className="md:hidden bg-zinc-900 border border-zinc-800 rounded-lg py-1 px-2 text-sm font-medium focus:ring-0 text-zinc-300 appearance-none shadow-sm"
            >
              <option value="dashboard">{t.nav.overview}</option>
              <option value="form">{t.nav.form}</option>
              <option value="workflow">{t.nav.workflow}</option>
              <option value="hitl">{t.nav.hitl}</option>
              <option value="about">{t.nav.about}</option>
            </select>
          </div>
          </div>
        </motion.header>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10, filter: 'blur(2px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(2px)' }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {activeTab === 'dashboard' && <DashboardView onNavigateTo={(tab) => setActiveTab(tab as TabId)} />}
            {activeTab === 'form' && <FormView onNavigateTo={(tab) => setActiveTab(tab as TabId)} />}
            {activeTab === 'workflow' && <WorkflowView />}
            {activeTab === 'hitl' && <HITLView />}
            {activeTab === 'about' && <AboutView />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
