"use client";

import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useI18n } from '@/lib/i18n';

// We import the web component dynamically so it doesn't run during SSR.
const N8nDemo = dynamic(
  () => 
    // @ts-ignore
    import('@n8n_io/n8n-demo-component').then(() => {
      return function N8nDemoComponent(props: any) {
        // @ts-ignore
        return <n8n-demo {...props}></n8n-demo>;
      };
    }),
  { ssr: false }
);

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'n8n-demo': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

function LazyWorkflowDisplay({ loading, error, workflowData, delayMs = 0 }: { loading: boolean, error: boolean, workflowData: any, delayMs?: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (delayMs > 0) {
          setTimeout(() => setIsVisible(true), delayMs);
        } else {
          setIsVisible(true);
        }
        observer.disconnect();
      }
    }, { rootMargin: '300px' });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delayMs]);

  return (
    <div ref={ref} className="w-full border border-white/[0.08] rounded-2xl overflow-hidden relative" style={{ minHeight: '400px' }}>
      {!isVisible || loading ? (
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/50 z-10">
          <Loader2 className="w-8 h-8 text-zinc-500 animate-spin" />
        </div>
      ) : error ? (
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-950 z-10 text-zinc-500 text-sm">
          {t.workflow.noData}
        </div>
      ) : (
        <N8nDemo 
          className="w-full h-full block"
          workflow={workflowData ? JSON.stringify(workflowData) : "{}"}
          frame="true"
          clicktointeract="true"
          collapseformobile="true"
          theme="dark"
          style={{
            '--n8n-workflow-min-height': '400px',
            '--n8n-frame-background-color': 'transparent',
            '--n8n-iframe-border-radius': '0px'
          } as React.CSSProperties}
        />
      )}
    </div>
  );
}

export default function WorkflowView() {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [workflowData, setWorkflowData] = useState<any>(null);
  const [showStages, setShowStages] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    if (!loading && !error) {
      const timer = setTimeout(() => setShowStages(true), 1200);
      return () => clearTimeout(timer);
    } else if (error) {
      setShowStages(true);
    }
  }, [loading, error]);

  useEffect(() => {
    // Try to load the user's workflow JSON from the workflows folder
    fetch('/workflows/hitl.json')
      .then((res) => {
        if (!res.ok) throw new Error("Workflow file not found");
        return res.json();
      })
      .then((data) => {
        setWorkflowData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading workflow:', err);
        setError(true);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#stage-')) {
      const scrollTimer = setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300); // Wait for page transition
      return () => clearTimeout(scrollTimer);
    }
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24 px-4 sm:px-6">
      <header className="space-y-4">
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-100">{t.workflow.title}</h2>
        <div className="space-y-3 max-w-4xl text-zinc-400 text-sm leading-relaxed">
          <p>{t.workflow.subtitle}</p>
          <p>{t.workflow.description}</p>
        </div>
      </header>
      
      <div className="w-full border border-white/[0.08] rounded-2xl overflow-hidden relative" style={{ minHeight: '400px' }}>
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/50 z-10">
            <Loader2 className="w-8 h-8 text-zinc-500 animate-spin" />
          </div>
        )}
        {error ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950 z-10 text-zinc-500 gap-2">
            <span className="text-2xl">⚠️</span>
            <p>{t.workflow.error}</p>
            <p className="text-sm" dangerouslySetInnerHTML={{ __html: t.workflow.uploadManual }}></p>
          </div>
        ) : (
          <N8nDemo 
            className="w-full h-full block"
            workflow={workflowData ? JSON.stringify(workflowData) : "{}"}
            frame="true"
            clicktointeract="true"
            collapseformobile="true"
            theme="dark"
            style={{
              '--n8n-workflow-min-height': '400px',
              '--n8n-frame-background-color': 'transparent',
              '--n8n-iframe-border-radius': '0px'
            } as React.CSSProperties}
          />
        )}
      </div>

      <div className="space-y-16 pt-8">
        {['A', 'B', 'C', 'D', 'E'].map((stage, idx) => (
          <div key={stage} id={`stage-${stage.toLowerCase()}`} className="space-y-4 pt-16 -mt-16">
            <h3 className="text-2xl font-medium text-zinc-200 tracking-tight">{t.workflow.stage} {stage}: {t.workflow.stages[stage.toLowerCase() as keyof typeof t.workflow.stages] || ''}</h3>
            <LazyWorkflowDisplay loading={loading || !showStages} error={error} workflowData={workflowData} delayMs={idx * 300} />
          </div>
        ))}
      </div>
    </div>
  );
}