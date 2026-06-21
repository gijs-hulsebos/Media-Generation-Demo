"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'nl';

interface Translations {
  nav: { overview: string; form: string; workflow: string; planning: string; hitl: string; about: string; language: string };
  common: { submit: string; loading: string; success: string; error: string; cancel: string; save: string; selectOption: string };
  workflow: { title: string; subtitle: string; description: string; stage: string; noData: string; error: string; uploadManual: string; stages: { a: string; b: string; c: string; d: string; e: string; } };
  form: { 
    title: string; subtitle: string; clientName: string; platform: string; 
    contentType: string; audience: string; brandVoice: string; angles: string;
    topicHint: string; toneNote: string;
    hitlMode: string; hitlModeSubtitle: string; hitlModeOff: string; hitlModeOn: string;
    placeholders: { clientName: string; audience: string; angles: string; topicHint: string; toneNote: string; brandVoice: string; };
    tone: { professional: string; casual: string; bold: string; academic: string; };
    type: { article: string; social: string; newsletter: string; ad: string; thoughtLeadership: string; productAnnouncement: string; customerStory: string; culturePost: string; dataPost: string; };
    platforms: { x: string; linkedin: string; };
  };
  dashboard: {
    title: string; subtitle: string; activePipelines: string; successRate: string; pendingApprovals: string; subworkflows: string; pipeline: string;
    status: { idle: string; running: string; waiting: string; completed: string; pendingNode: string; completedNode: string; activeNode: string; };
    nodeForm: string; nodePlan: string; nodeExec: string; nodeHitl: string; nodeDone: string;
    exploreMapText: string; viewMapBtn: string;
  };
  planning: {
    title: string; subtitle: string; routing: string; strategy: string; copy: string; seo: string;
    logicPreview: string; inputValues: string; directedTo: string;
  };
  hitl: {
    title: string; subtitle: string; approve: string; reject: string; edit: string; feedTile: string;
    logs: string; logPerf: string; logErr: string;
    mockContent: string;
  };
}

const dictionary: Record<Language, Translations> = {
  en: {
    nav: {
      overview: "Pipeline Overview",
      form: "Ingestion Form",
      workflow: "Workflow Map",
      planning: "Reference Map",
      hitl: "Review & HITL",
      about: "About",
      language: "Language"
    },
    common: { submit: "Submit to AI Pipeline", loading: "Processing...", success: "Webhook Triggered Successfully", error: "An error occurred", cancel: "Cancel", save: "Save Changes", selectOption: "Select an option ..." },
    workflow: { title: "Workflow Map", subtitle: "Sales are built on the foundation of transparency, reliability, and understandability. That's why we don't just build n8n workflows, we strategically engineer the entire architecture, layout, and orchestration process.", description: "This complete visual map brings together all subworkflows into one single, logical diagram showing the entire process. While these workflows appear united here, they are intentionally split up behind the scenes to significantly improve performance and Developer Experience (DX).", stage: "Stage", noData: "Workflow data not available.", error: "Could not load the workflow JSON.", uploadManual: "Please upload your exported workflow as <code>hitl.json</code> in the <code>public/workflows</code> folder.", stages: { a: "Data Inflow", b: "Strategy", c: "Generation", d: "Quality Control", e: "Delivery" } },
    form: { 
      title: "New Content Brief",
      subtitle: "Submit a new content request. Your workflow will move this brief through Sofia (strategy), Marcus (creative), and Taylor (review) before the post is ready.",
      clientName: "Client",
      platform: "Platform",
      contentType: "Content Type",
      audience: "Target Audience",
      brandVoice: "Brand Voice",
      angles: "Core Angles & Context",
      topicHint: "Topic Hint",
      toneNote: "Tone Note",
      hitlMode: "Autopilot",
      hitlModeSubtitle: "Require manual approval before final rendering",
      hitlModeOff: "Manual Review",
      hitlModeOn: "Autopilot",
      placeholders: {
        clientName: "e.g. Acme Corp",
        topicHint: "A seed idea or theme: optional",
        toneNote: "Any specific tone or framing guidance: optional",
        brandVoice: "Direct, confident, and human. Short sentences. Active voice.",
        audience: "e.g. CTOs and Tech Leads",
        angles: "What are the core talking points or the main narrative?"
      },
      tone: {
        professional: "Professional",
        casual: "Casual & Friendly",
        bold: "Bold & Direct",
        academic: "Academic"
      },
      type: {
        article: "Long-form Article",
        social: "Social Media Thread",
        newsletter: "Email Newsletter",
        ad: "Ad Copy",
        thoughtLeadership: "Thought leadership",
        productAnnouncement: "Product / announcement",
        customerStory: "Customer story",
        culturePost: "Culture post",
        dataPost: "Data post"
      },
      platforms: {
        x: "X (Twitter)",
        linkedin: "LinkedIn"
      }
    },
    dashboard: {
      title: "System Overview",
      subtitle: "MediaGen automates the creation of high-converting social media posts for LinkedIn, X, and Instagram through intelligent AI orchestration.",
      activePipelines: "Total Nodes",
      successRate: "Active Connections",
      pendingApprovals: "HITL Checkpoints",
      subworkflows: "Subworkflows",
      pipeline: "Execution Pipeline Structure",
      status: { idle: "Idle", running: "Running", waiting: "Waiting on HITL", completed: "Completed", pendingNode: "Pending", completedNode: "Completed", activeNode: "Active" },
      nodeForm: "Ingestion", nodePlan: "Planning", nodeExec: "Execution Agents", nodeHitl: "HITL Approval", nodeDone: "Logging",
      exploreMapText: "Learn the full details about the workflow orchestration and agent decisions in the workflow map.",
      viewMapBtn: "View Workflow Map"
    },
    planning: {
      title: "Reference Map & Routing",
      subtitle: "Visualizing how inputs are routed to specialized sub-workflows.",
      routing: "Active Routing Logic",
      strategy: "Strategy Agent \u2192 Defines Outline",
      copy: "Copywriting Agent \u2192 Drafts Content",
      seo: "SEO Optimizer \u2192 Injects Keywords",
      logicPreview: "Logic Preview Payload",
      inputValues: "Form Inputs",
      directedTo: "Delegated to Sub-workflow"
    },
    hitl: {
      title: "Human-in-the-Loop",
      subtitle: "Review, edit, and approve AI-generated content before final output.",
      approve: "Approve",
      reject: "Route to Rejection Queue",
      edit: "Inline Edit Content",
      feedTile: "Generated Draft for",
      logs: "System Logs",
      logPerf: "Performance Logging: OK",
      logErr: "Error Logging: 0 errors",
      mockContent: "This is a simulated piece of content generated by the AI orchestration engine. In production, this would be the payload fetched from your n8n output webhook. Please review the material below."
    }
  },
  nl: {
    nav: {
      overview: "Pipeline Overzicht",
      form: "Nieuwe Briefing",
      workflow: "Workflow Map",
      planning: "Referentiekaart",
      hitl: "Beoordelingsruimte",
      about: "Over",
      language: "Taal"
    },
    common: { submit: "Verstuur naar AI Pipeline", loading: "Bezig met verwerken...", success: "Webhook Succesvol Getriggerd", error: "Er is een fout opgetreden", cancel: "Annuleer", save: "Opslaan", selectOption: "Selecteer een optie ..." },
    workflow: { title: "Workflow Map", subtitle: "Verkoop is gebouwd op de fundering van transparantie, betrouwbaarheid en begrijpelijkheid. Daarom bouwen we niet zomaar n8n workflows, we ontwerpen strategisch de volledige architectuur, lay-out en het orkestratieproces.", description: "Deze complete visuele kaart brengt alle subworkflows samen in één logisch diagram dat het gehele proces toont. Hoewel deze workflows hier als één geheel worden gepresenteerd, zijn ze achter de schermen opgesplitst om de prestaties en Developer Experience (DX) aanzienlijk te verbeteren.", stage: "Fase", noData: "Workflow gegevens niet beschikbaar.", error: "Kon de workflow JSON niet laden.", uploadManual: "Upload alstublieft uw geëxporteerde workflow als <code>hitl.json</code> in de <code>public/workflows</code> map.", stages: { a: "Data Inflow", b: "Strategie", c: "Generatie", d: "Kwaliteitscontrole", e: "Oplevering" } },
    form: {
      title: "Nieuwe Content Brief",
      subtitle: "Verstuur een nieuwe content aanvraag. Je workflow zal deze briefing door Sofia (strategie), Marcus (creatie), en Taylor (beoordeling) laten gaan voordat de post klaar is.",
      clientName: "Klant",
      platform: "Platform",
      contentType: "Content Type",
      audience: "Doelgroep",
      brandVoice: "Merkstem",
      angles: "Kernpunten & Context",
      topicHint: "Onderwerpsuggestie",
      toneNote: "Toonnotitie",
      hitlMode: "Autopilot",
      hitlModeSubtitle: "Vereist handmatige goedkeuring voor afronding",
      hitlModeOff: "Handmatige Beoordeling",
      hitlModeOn: "Autopilot",
      placeholders: {
        clientName: "bijv. Acme Corp",
        topicHint: "Een basisidee of thema: optioneel",
        toneNote: "Specifieke toon of framing richtlijnen: optioneel",
        brandVoice: "Direct, zelfverzekerd en menselijk. Korte zinnen. Actieve stem.",
        audience: "bijv. CTO's en Tech Leads",
        angles: "Wat is de belangrijkste boodschap, of de belangrijkste verhaallijn?"
      },
      tone: {
        professional: "Professioneel",
        casual: "Informeel & Vriendelijk",
        bold: "Gedurfd & Direct",
        academic: "Academisch"
      },
      type: {
        article: "Lang Artikel",
        social: "Social Media Draad",
        newsletter: "E-mail Nieuwsbrief",
        ad: "Advertentietekst",
        thoughtLeadership: "Thought leadership",
        productAnnouncement: "Productaankondiging",
        customerStory: "Klantverhaal",
        culturePost: "Cultuurpost",
        dataPost: "Datapost"
      },
      platforms: {
        x: "X (Twitter)",
        linkedin: "LinkedIn"
      }
    },
    dashboard: {
      title: "Systeemoverzicht",
      subtitle: "MediaGen automatiseert de creatie van hoog-converterende social media posts voor LinkedIn, X en Instagram via intelligente AI-orkestratie.",
      activePipelines: "Totaal Aantal Nodes",
      successRate: "Actieve Connecties",
      pendingApprovals: "HITL Checkpoints",
      subworkflows: "Subworkflows",
      pipeline: "Uitvoeringsstructuur Pipeline",
      status: { idle: "Inactief", running: "Bezig", waiting: "Wacht op HITL", completed: "Voltooid", pendingNode: "Wachtend", completedNode: "Voltooid", activeNode: "Actief" },
      nodeForm: "Opname", nodePlan: "Planning", nodeExec: "Uitvoerende Agenten", nodeHitl: "HITL Goedkeuring", nodeDone: "Vastlegging",
      exploreMapText: "Lees de volledige details over de workflow orkestratie en de beslissingen van de agent in de workflow map.",
      viewMapBtn: "Bekijk Workflow Map"
    },
    planning: {
      title: "Referentiekaart & Routering",
      subtitle: "Visualisatie van hoe input wordt doorgestuurd naar gespecialiseerde workflows.",
      routing: "Actieve Routeringslogica",
      strategy: "Strategie Agent \u2192 Maakt Structuur",
      copy: "Tekstschrijver Agent \u2192 Schrijft Concept",
      seo: "SEO Optimalisator \u2192 Voegt Kernwoorden Toe",
      logicPreview: "Logica Voorbeeld Payload",
      inputValues: "Formulier Inputs",
      directedTo: "Toegewezen aan Sub-workflow"
    },
    hitl: {
      title: "Human-in-the-Loop",
      subtitle: "Beoordeel, bewerk en keur AI-gegenereerde content goed voor definitieve publicatie.",
      approve: "Goedkeuren & Publiceren",
      reject: "Afkeuren",
      edit: "Concept Bewerken",
      feedTile: "Gegenereerd Concept voor",
      logs: "Systeemlogboeken",
      logPerf: "Prestatielogboek: OK",
      logErr: "Foutlogboek: 0 fouten",
      mockContent: "Dit is een gesimuleerd stuk content gegenereerd door de AI-orkestratie-engine. In productie zou dit de payload zijn die is opgehaald uit je n8n-outputwebhook. Beoordeel het onderstaande materiaal."
    }
  }
};

interface I18nContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const I18nContext = createContext<I18nContextProps | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const value = {
    language,
    setLanguage,
    t: dictionary[language]
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
