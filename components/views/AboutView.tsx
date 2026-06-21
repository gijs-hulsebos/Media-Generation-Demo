import React from 'react';
import { useI18n } from '@/lib/i18n';
import { motion } from 'motion/react';
import { Target, Zap, Server, Code2 } from 'lucide-react';

export default function AboutView() {
  const { language } = useI18n();

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-12 pt-4">
      <motion.header 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-4"
      >
        <h1 className="text-4xl font-medium tracking-tight text-zinc-100">
          {language === 'en' ? 'About This Project' : 'Over Dit Project'}
        </h1>
        <p className="text-zinc-400 text-[15px] max-w-2xl leading-relaxed">
          {language === 'en' 
            ? 'MediaGen is a conceptual AI orchestration pipeline designed and built by Gijs Hulsebos. It demonstrates how modern AI services can be seamlessly integrated into high-end, responsive user interfaces.'
            : 'MediaGen is een conceptuele AI-orkestratie pipeline, ontworpen en gebouwd door Gijs Hulsebos. Het toont aan hoe moderne AI-diensten naadloos geïntegreerd kunnen worden in high-end, responsieve gebruikersinterfaces.'}
        </p>
      </motion.header>

      <motion.div 
         initial={{ opacity: 0, y: 10 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.3, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
         className="bg-zinc-900/50 border border-white/[0.04] rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center sm:items-start gap-8"
      >
        <div className="w-24 h-24 sm:w-32 sm:h-32 shrink-0 rounded-[1.5rem] bg-zinc-800 border border-white/[0.08] shadow-xl flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 hover:scale-[1.02] cursor-default">
           {/* Fallback avatar if no image */}
           <span className="text-3xl font-serif text-zinc-500 italic block">GH</span>
        </div>
        <div className="flex-1 text-center sm:text-left space-y-4">
          <div>
            <h3 className="text-2xl font-medium tracking-tight text-zinc-100">Gijs Hulsebos</h3>
            <p className="text-zinc-500 text-[13px] tracking-widest uppercase font-semibold mt-1">Creator & Engineer</p>
          </div>
          <p className="text-[15px] text-zinc-400 leading-relaxed max-w-xl">
            {language === 'en'
              ? "I specialize in bridging the gap between sophisticated engineering and premium interaction design. My thesis is that enterprise software doesn't have to look like a generic spreadsheet. MediaGen is a testament to blending AI infrastructure with an ultra-luxurious, dark-matte aesthetic."
              : "Ik ben gespecialiseerd in het overbruggen van de kloof tussen geavanceerde techniek en premium interactieontwerp. Mijn stelling is dat enterprise software er niet hoeft uit te zien als een generieke spreadsheet. MediaGen is een bewijs van het blenden van AI-infrastructuur met een ultra-luxe, dark-matte esthetiek."}
          </p>
          <div className="pt-2 flex flex-wrap gap-2 justify-center sm:justify-start">
             <span className="px-3 py-1.5 bg-zinc-950 border border-white/[0.04] rounded-lg text-xs font-mono text-zinc-500">Frontend Architecture</span>
             <span className="px-3 py-1.5 bg-zinc-950 border border-white/[0.04] rounded-lg text-xs font-mono text-zinc-500">UI/UX Design</span>
             <span className="px-3 py-1.5 bg-zinc-950 border border-white/[0.04] rounded-lg text-xs font-mono text-zinc-500">AI Integration</span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="bg-zinc-800/40 backdrop-blur-xl border border-white/[0.04] rounded-2xl p-8 hover:bg-zinc-800/60 hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] hover:border-zinc-600/[0.4] transition-all duration-300 group"
        >
          <div className="w-12 h-12 bg-zinc-900 border border-white/[0.08] rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:bg-zinc-800 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
            <Target className="w-5 h-5 text-zinc-100" />
          </div>
          <h3 className="text-lg font-medium text-zinc-100 mb-3 tracking-tight">
            {language === 'en' ? 'The Objective' : 'Het Doel'}
          </h3>
          <p className="text-[14px] text-zinc-400 leading-relaxed">
            {language === 'en'
              ? 'This interface is a pure demo of rapid prototyping capabilities. It serves as a visual playground to test complex state management, fluid micro-interactions, and premium dark mode aesthetics without the constraints of a legacy codebase.'
              : 'Deze interface is een pure demo van rapid prototyping mogelijkheden. Het dient als een visuele speeltuin om complexe state management, vloeiende micro-interacties en premium dark mode esthetiek te testen zonder de beperkingen van een legacy codebase.'}
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="bg-zinc-800/40 backdrop-blur-xl border border-white/[0.04] rounded-2xl p-8 hover:bg-zinc-800/60 hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] hover:border-zinc-600/[0.4] transition-all duration-300 group"
        >
          <div className="w-12 h-12 bg-zinc-900 border border-white/[0.08] rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:bg-zinc-800 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
            <Zap className="w-5 h-5 text-zinc-100" />
          </div>
          <h3 className="text-lg font-medium text-zinc-100 mb-3 tracking-tight">
            {language === 'en' ? 'Speed & Execution' : 'Snelheid & Uitvoering'}
          </h3>
          <p className="text-[14px] text-zinc-400 leading-relaxed">
             {language === 'en'
              ? 'Built to demonstrate that high-end, production-ready frontend code can be generated and iterated upon swiftly. The entire architecture embraces modern Next.js paradigms, Tailwind CSS, and precise Framer Motion animations.'
              : 'Gebouwd om aan te tonen dat high-end, productieklare frontend code snel gegenereerd en geïtereerd kan worden. De gehele architectuur omarmt moderne Next.js paradigma\'s, Tailwind CSS en precieze Framer Motion animaties.'}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
