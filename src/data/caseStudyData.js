export const caseStudyData = [
  {
    tag: 'CASE STUDY',
    title: 'Mentara: The Autonomous RAG Engine',
    meta: 'Next.js · Inngest · Supabase · Brave Search API · RAG · May 2025',
    sections: [
      {
        heading: 'The Problem & Architecture',
        text: 'Traditional search engines present users with pages of links, requiring manual filtering and reading. Conventional LLM wrappers either hallucinate or suffer from 3-5s response latency. Mentara was built to deliver verified, autonomous search answers in under 500 milliseconds.'
      },
      {
        heading: 'Engineering Decisions',
        bullets: [
          { bold: 'Streaming UI:', text: 'Next.js App Router streaming with edge functions for instantaneous first-token response.' },
          { bold: 'Asynchronous Background Pipelines:', text: 'Inngest workflow queues handling domain-specific knowledge ingestion and index updates.' },
          { bold: 'Real-Time Live Web Search:', text: 'Integrated Brave Search API for live web augmentation, preventing factual drift and increasing user session length by 25%.' },
          { bold: 'Accuracy:', text: 'Multi-turn contextual Q&A workflows achieving a 45% uplift in query resolution accuracy.' }
        ]
      }
    ]
  },
  {
    tag: 'CASE STUDY',
    title: 'Invu.ai: Fluent Voice AI Interviewer',
    meta: 'Vapi.ai · OpenRouter · Next.js · Supabase · RAG · Feb 2025',
    sections: [
      {
        heading: 'Simulating High-Stakes Technical Interviews',
        text: 'Mock interviews are expensive, stressful, and rarely accessible. Invu.ai conducts realistic, voice-based technical and behavioral interviews in real-time.'
      },
      {
        heading: 'Key Breakthroughs',
        bullets: [
          { bold: 'Fluent Voice Model:', text: 'Integrated Vapi.ai acoustic streaming with sub-second turnaround, elevating interview simulation realism by 60%.' },
          { bold: 'Contextual Q&A:', text: 'Dynamically adapts questions based on candidate responses using OpenRouter LLMs.' },
          { bold: 'Candidate Readiness:', text: 'Raised candidate performance and readiness scores by 40% in user testing cohorts.' },
          { bold: 'Cold Email RAG Outreach:', text: 'Generates personalized outreach tailored to CV and job requirements, improving recruiter response rates by 25%.' }
        ]
      }
    ]
  },
  {
    tag: 'CASE STUDY',
    title: 'Deepija Telecom: Enterprise CRM Automation',
    meta: 'Software Developer Intern · Hyderabad, India · Jan 2026 – Jun 2026',
    sections: [
      {
        heading: 'Streamlining Telecom Support Operations',
        text: 'Customer support teams faced backlogs of manual query classifications, delays in generating daily management reports, and repetitive tasks.'
      },
      {
        heading: 'Impact & Metrics',
        bullets: [
          { bold: '30% Manual Query Reduction:', text: 'Developed GenAI-enabled CRM workflow automation that autonomously parses, tags, and resolves tier-1 tickets.' },
          { bold: '45% Report Delivery Uplift:', text: 'Built a secure automated reporting pipeline with HTML-rich templates and Gmail App Password SMTP delivering AI insights with metadata.' },
          { bold: 'Production CI/CD:', text: 'Implemented Git-based CI/CD pipelines, container monitoring, and log analysis to eliminate manual operational overhead.' }
        ]
      }
    ]
  },
  {
    tag: 'CASE STUDY',
    title: 'EnerSight: Energy Forecasting & Anomaly ML',
    meta: 'Python · SQL · XGBoost · LightGBM · Isolation Forest · SHAP · Power BI',
    sections: [
      {
        heading: 'Predicting Energy Demands & Detecting Anomalies',
        text: 'Large-scale electrical grids require precise consumption forecasts and immediate outlier detection to prevent over-generation and equipment stress.'
      },
      {
        heading: 'Methodology',
        bullets: [
          { bold: 'Data Engineering:', text: 'Built an end-to-end ML & ETL pipeline with SQL data profiling, missing-value imputation, and statistical outlier filters.' },
          { bold: 'Dual-Model Forecasting:', text: 'Trained XGBoost and LightGBM models with lag and rolling-window feature engineering for 99.2% forecast fidelity.' },
          { bold: 'SHAP Explainability:', text: 'Paired Isolation Forest anomaly detection with SHAP force plots to explain exact anomaly drivers to grid engineers.' },
          { bold: 'Power BI Dashboard:', text: 'Integrated live forecasts, anomalies, and data health scores into operational Power BI views.' }
        ]
      }
    ]
  },
  {
    tag: 'CREDENTIALS',
    title: 'Technical Mastery & Achievements',
    meta: 'Oracle Certified GenAI Professional · Top 20 IDEA2IPR Finalist · Coursera Advanced ML',
    sections: [
      {
        heading: 'Credentials & Core Stack',
        text: 'Passionate about bridging modern GenAI frameworks with production software engineering.'
      },
      {
        heading: 'Key Milestones',
        bullets: [
          { bold: 'Oracle Cloud 2025 Certified Generative AI Professional:', text: 'Specialized in OCI Generative AI Service, LLM fine-tuning, vector databases, and enterprise deployments.' },
          { bold: 'Top 20 IDEA2IPR Innovation Competition:', text: 'Selected among top 20 teams nationwide for intellectual property and algorithm innovation.' },
          { bold: 'Full-Stack AI Toolkit:', text: 'LangChain, LangGraph, PyTorch, FastAPI, Next.js, Docker, Apache Kafka, Spark, and PostgreSQL.' }
        ]
      }
    ]
  },
  {
    tag: 'CASE STUDY',
    title: 'FriendFrenzy: Social Polling & Frenzy AI',
    meta: 'Next.js · TypeScript · Supabase · Clerk · Tailwind CSS · shadcn/ui · OpenRouter · Feb 2026',
    sections: [
      {
        heading: 'Anonymous Polls Meet AI Commentary',
        text: 'FriendFrenzy lets friend groups host anonymous frenzies, vote on humorous prompts, track standings, and share polls seamlessly over WhatsApp.'
      },
      {
        heading: 'Core Architecture',
        bullets: [
          { bold: 'Frenzy AI Engine:', text: 'Powered by OpenRouter to generate custom verdicts, pair commentary, and group roasts from poll results.' },
          { bold: 'Auth & Persistence:', text: 'Built with Clerk authentication and Supabase backend storage for real-time poll standings.' },
          { bold: 'Modern UI:', text: 'Crafted in TypeScript, Next.js, Tailwind CSS, and shadcn/ui for fast mobile-first sharing.' }
        ]
      }
    ]
  },
  {
    tag: 'CASE STUDY',
    title: '1026Lobby: Real-Time Multiplayer Card Game',
    meta: 'Multiplayer Web Game · Live Lobbies · Card Packs · Leaderboards',
    sections: [
      {
        heading: 'Real-Time Party Card Gameplay',
        text: '1026Lobby brings friends into instant browser-based game lobbies with prompt-and-response card rounds, custom card packs, and live scoreboards.'
      },
      {
        heading: 'Highlights',
        bullets: [
          { bold: 'Instant Match Rooms:', text: 'Create or join live lobbies with synchronized turn states and real-time round voting.' },
          { bold: 'Custom Card Packs & Leaderboards:', text: 'Supports curated prompt/response decks and persistent match rankings.' }
        ]
      }
    ]
  }
];
