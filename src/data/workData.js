export const workProjects = [
  {
    id: 'mentara',
    tabLabel: '01 Mentara',
    tag: 'RAG & SEARCH',
    title: 'Mentara',
    subtitle: 'Autonomous AI Web Search Engine',
    summary:
      'Delivers verified, real-time conversational answers using edge streaming, Inngest queues, and live Brave web augmentation.',
    kpis: [
      { v: '<500ms', l: 'End-to-end latency' },
      { v: '+45%', l: 'Query accuracy' },
    ],
    stack: ['Next.js', 'Inngest', 'Supabase', 'Brave API'],
    actionText: 'Read full case study ↗',
  },
  {
    id: 'invu',
    tabLabel: '02 Invu.ai',
    tag: 'VOICE AI',
    title: 'Invu.ai',
    subtitle: 'Real-Time Voice Interview Simulator',
    summary:
      'Conducts adaptive technical & behavioral voice interviews via Vapi.ai acoustic streaming and OpenRouter LLMs.',
    kpis: [
      { v: '+40%', l: 'Candidate readiness' },
      { v: '+60%', l: 'Voice realism' },
    ],
    stack: ['Vapi.ai', 'OpenRouter', 'Next.js', 'RAG'],
    actionText: 'Read full case study ↗',
  },
  {
    id: 'deepija',
    tabLabel: '03 Deepija',
    tag: 'ENTERPRISE GENAI',
    title: 'Deepija Telecom',
    subtitle: 'Enterprise CRM & Reporting Automation',
    summary:
      'Built GenAI ticket triage and automated HTML insight reporting pipelines with Git CI/CD during my SDE internship.',
    kpis: [
      { v: '-30%', l: 'Manual CRM queries' },
      { v: '+45%', l: 'Report delivery' },
    ],
    stack: ['Python', 'GenAI', 'SMTP', 'CI/CD'],
    actionText: 'Read full case study ↗',
  },
  {
    id: 'enersight',
    tabLabel: '04 EnerSight',
    tag: 'ML & DATA PIPELINE',
    title: 'EnerSight',
    subtitle: 'Energy Forecasting & Anomaly Intelligence',
    summary:
      'End-to-end time-series ETL & dual-model forecasting pipeline paired with Isolation Forest anomaly detection and SHAP.',
    kpis: [
      { v: '99.2%', l: 'Forecast fidelity' },
      { v: 'SHAP', l: 'Explainable ML' },
    ],
    stack: ['XGBoost', 'LightGBM', 'SQL', 'Power BI'],
    actionText: 'Read full case study ↗',
  },
  {
    id: 'credentials',
    tabLabel: '05 Credentials',
    tag: 'CREDENTIALS',
    title: 'Credentials',
    subtitle: 'Certifications & Core Engineering Stack',
    summary:
      'Oracle Cloud 2025 Certified Generative AI Professional and Top 20 National Finalist in IDEA2IPR.',
    kpis: [
      { v: "OCI '25", l: 'Oracle GenAI Pro' },
      { v: 'Top 20', l: 'IDEA2IPR National' },
    ],
    stack: ['LangGraph', 'PyTorch', 'FastAPI', 'Kafka'],
    actionText: 'View credentials ↗',
  },
];
