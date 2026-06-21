"use client";

import React, { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Send, Loader2, CheckCircle2, ChevronDown } from 'lucide-react';

// =========================================================================
// N8N INTEGRATION CONFIGURATION
// =========================================================================
export const N8N_MAIN_TRIGGER_URL: string = "https://gijs-hulsebos.app.n8n.cloud/webhook/ed438577-5f88-4abe-8041-1039c2fe5493";

export default function FormView({ onNavigateTo }: { onNavigateTo: (id: string) => void }) {
  const { t } = useI18n();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    clientName: '',
    platform: '',
    contentType: '',
    topicHint: '',
    toneNote: '',
    brandVoice: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      if (N8N_MAIN_TRIGGER_URL === 'YOUR_WEBHOOK_URL_HERE' || N8N_MAIN_TRIGGER_URL.includes('your-n8n-instance')) {
        await new Promise(resolve => setTimeout(resolve, 300));
      } else {
        await fetch(N8N_MAIN_TRIGGER_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      }
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onNavigateTo('planning');
      }, 500);
    } catch (e) {
      console.error(e);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onNavigateTo('planning');
      }, 500);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.clientName && formData.platform && formData.contentType;

  return (
    <div className="max-w-3xl mx-auto space-y-12 pb-24">
      <header className="space-y-3">
        <h1 className="text-3xl font-medium tracking-tight text-zinc-100">{t.form.title}</h1>
        <p className="text-zinc-400 text-sm leading-relaxed">{t.form.subtitle}</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8 bg-black/60 backdrop-blur-2xl border border-white/[0.04] rounded-[2rem] p-8 sm:p-12 transition-all duration-300 hover:border-white/[0.08] hover:shadow-[0_8px_40px_rgb(0,0,0,0.6)]">
        
        {/* Client Name */}
        <div className="space-y-3">
          <label className="block text-[13px] font-medium text-zinc-300 tracking-tight">
            {t.form.clientName} <span className="text-[#f87171] ml-0.5">*</span>
          </label>
           <input
            type="text"
            required
            value={formData.clientName}
            onChange={(e) => setFormData(p => ({ ...p, clientName: e.target.value }))}
            className="w-full rounded-2xl border border-white/[0.08] bg-black/40 px-5 py-4 text-[15px] text-zinc-100 focus:border-zinc-500 focus:bg-zinc-900/80 focus:outline-none focus:ring-4 focus:ring-white/[0.03] transition-all duration-200 shadow-inner hover:border-white/[0.12]"
          />
        </div>

        {/* Platform */}
        <div className="space-y-3">
          <label className="block text-[13px] font-medium text-zinc-300 tracking-tight">
            {t.form.platform} <span className="text-[#f87171] ml-0.5">*</span>
          </label>
          <div className="relative">
            <select
              required
              value={formData.platform}
              onChange={(e) => setFormData(p => ({ ...p, platform: e.target.value }))}
              className="appearance-none w-full rounded-2xl border border-white/[0.08] bg-black/40 px-5 py-4 text-[15px] text-zinc-100 focus:border-zinc-500 focus:bg-zinc-900/80 focus:outline-none focus:ring-4 focus:ring-white/[0.03] transition-all duration-200 shadow-inner hover:border-white/[0.12] [&>option]:bg-zinc-900"
            >
              <option value="" disabled>{t.common.selectOption}</option>
              <option value="linkedin">{t.form.platforms.linkedin}</option>
              <option value="x">{t.form.platforms.x}</option>
            </select>
            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>
        </div>

        {/* Content Type */}
        <div className="space-y-3">
          <label className="block text-[13px] font-medium text-zinc-300 tracking-tight">
            {t.form.contentType} <span className="text-[#f87171] ml-0.5">*</span>
          </label>
          <div className="relative">
            <select
              required
              value={formData.contentType}
              onChange={(e) => setFormData(p => ({ ...p, contentType: e.target.value }))}
              className="appearance-none w-full rounded-2xl border border-white/[0.08] bg-black/40 px-5 py-4 text-[15px] text-zinc-100 focus:border-zinc-500 focus:bg-zinc-900/80 focus:outline-none focus:ring-4 focus:ring-white/[0.03] transition-all duration-200 shadow-inner hover:border-white/[0.12] [&>option]:bg-zinc-900"
            >
              <option value="" disabled>{t.common.selectOption}</option>
              <option value="thought_leadership">{t.form.type.thoughtLeadership}</option>
              <option value="product_announcement">{t.form.type.productAnnouncement}</option>
              <option value="customer_story">{t.form.type.customerStory}</option>
              <option value="culture_post">{t.form.type.culturePost}</option>
              <option value="data_post">{t.form.type.dataPost}</option>
            </select>
            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>
        </div>

        {/* Topic Hint */}
        <div className="space-y-3">
          <label className="block text-[13px] font-medium text-zinc-300 tracking-tight">
            {t.form.topicHint}
          </label>
           <input
            type="text"
            value={formData.topicHint}
            onChange={(e) => setFormData(p => ({ ...p, topicHint: e.target.value }))}
            placeholder={t.form.placeholders.topicHint}
            className="w-full rounded-2xl border border-white/[0.08] bg-black/40 px-5 py-4 text-[15px] text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:bg-zinc-900/80 focus:outline-none focus:ring-4 focus:ring-white/[0.03] transition-all duration-200 shadow-inner hover:border-white/[0.12]"
          />
        </div>

        {/* Tone Note */}
        <div className="space-y-3">
          <label className="block text-[13px] font-medium text-zinc-300 tracking-tight">
            {t.form.toneNote}
          </label>
           <input
            type="text"
            value={formData.toneNote}
            onChange={(e) => setFormData(p => ({ ...p, toneNote: e.target.value }))}
            placeholder={t.form.placeholders.toneNote}
            className="w-full rounded-2xl border border-white/[0.08] bg-black/40 px-5 py-4 text-[15px] text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:bg-zinc-900/80 focus:outline-none focus:ring-4 focus:ring-white/[0.03] transition-all duration-200 shadow-inner hover:border-white/[0.12]"
          />
        </div>

        {/* Brand Voice */}
        <div className="space-y-3">
          <label className="block text-[13px] font-medium text-zinc-300 tracking-tight">
            {t.form.brandVoice}
          </label>
           <textarea
            rows={3}
            value={formData.brandVoice}
            onChange={(e) => setFormData(p => ({ ...p, brandVoice: e.target.value }))}
            placeholder={t.form.placeholders.brandVoice}
            className="w-full rounded-2xl border border-white/[0.08] bg-black/40 px-5 py-4 text-[15px] text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:bg-zinc-900/80 focus:outline-none focus:ring-4 focus:ring-white/[0.03] transition-all duration-200 resize-y shadow-inner hover:border-white/[0.12]"
          />
        </div>

        <div className="pt-8 border-t border-white/[0.04] flex">
           <button
            type="submit"
            disabled={isSubmitting || isSuccess || !isFormValid}
            className={`w-full relative inline-flex items-center justify-center px-8 py-4 text-[14px] font-medium rounded-full transition-all duration-200 tracking-wide outline-none shadow-sm
              ${
                isSuccess 
                  ? 'bg-[#10b981] text-white shadow-[#10b981]/20' 
                  : isSubmitting
                  ? 'bg-zinc-700 text-zinc-400 pointer-events-none'
                  : 'bg-[#f87171] text-white hover:bg-[#ef4444] disabled:opacity-50 disabled:pointer-events-none hover:shadow-[0_8px_20px_rgba(248,113,113,0.2)] hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0'
              }`}
          >
             <span className="flex items-center gap-2">
                {isSuccess ? (
                  <><CheckCircle2 className="w-5 h-5 animate-in zoom-in" /> {t.common.success}</>
                ) : isSubmitting ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> {t.common.loading}</>
                ) : (
                  <>{t.common.submit} <Send className="w-4 h-4 ml-1" /></>
                )}
             </span>
          </button>
        </div>

      </form>
    </div>
  );
}
