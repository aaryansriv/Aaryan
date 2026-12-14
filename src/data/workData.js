export const workProjects = [
  {
    id: 'mentara',
    tabLabel: '01 Mentara',
    tag: 'AI WEB ENGINE',
    statBig: '<500ms',
    statSub: 'Latency on real-time conversational search',
    title: 'Mentara Search Engine',
    bg: 'linear-gradient(135deg, #2F7FD8, #1A5A9E)',
    glow: 'rgba(47, 127, 216, 0.4)',
    theme: 'default',
    metrics: [
      { v: '<500ms', l: 'end-to-end response time' },
      { v: '+45%', l: 'query resolution accuracy' },
      { v: '+25%', l: 'longer user sessions (Brave API)' }
    ],
    actionText: 'Read full case study ↗'
  },
  {
    id: 'invu',
    tabLabel: '02 Invu.ai',
    tag: 'VOICE AI PLATFORM',
    statBig: '+40%',
    statSub: 'Candidate readiness score uplift',
    title: 'Invu.ai Interview Simulator',
    bg: 'linear-gradient(135deg, #9333EA, #6B21A8)',
    glow: 'rgba(147, 51, 234, 0.4)',
    theme: 'default',
    metrics: [
      { v: '+60%', l: 'realism via Fluent Voice (Vapi.ai)' },
      { v: '+25%', l: 'recruiter reply rates with cold RAG' }
    ],
    actionText: 'Read full case study ↗'
  },
  {
    id: 'deepija',
    tabLabel: '03 Deepija',
    tag: 'ENTERPRISE GENAI',
    statBig: '30%',
    statSub: 'Reduction in manual query handling',
    title: 'Deepija Telecom Automation',
    bg: 'linear-gradient(135deg, #FF6B4A, #E04F2E)',
    glow: 'rgba(255, 107, 74, 0.4)',
    theme: 'default',
    metrics: [
      { v: '30%', l: 'manual CRM query reduction' },
      { v: '45%', l: 'faster AI report delivery pipeline' },
      { v: 'CI/CD', l: 'automated Git deployments' }
    ],
    actionText: 'Read full case study ↗'
  },
  {
    id: 'enersight',
    tabLabel: '04 EnerSight',
    tag: 'ML & DATA PIPELINE',
    title: 'Large-scale Time Series',
    midTitle: 'EnerSight',
    statSub: 'Energy forecasting & Isolation Forest anomaly intelligence',
    bg: 'linear-gradient(135deg, #13233A, #0F172A)',
    glow: 'rgba(79, 158, 74, 0.3)',
    theme: 'dark',
    features: [
      'XGBoost & LightGBM forecasting',
      'Isolation Forest anomaly detection',
      'SHAP-based model explainability'
    ],
    actionText: 'Read full case study ↗'
  },
  {
    id: 'credentials',
    tabLabel: '05 Credentials',
    tag: 'CREDENTIALS',
    handTitle: 'Oracle Certified',
    statSub: 'GenAI Professional · IDEA2IPR Top 20 · Advanced ML.',
    title: 'Technical Mastery',
    bg: 'linear-gradient(135deg, #FFF8EC, #FFE4B5)',
    glow: 'rgba(255, 210, 63, 0.3)',
    theme: 'light',
    features: [
      'LangChain, LangGraph, PyTorch',
      'FastAPI, Next.js, Django',
      'Kafka, Spark, ETL, SQL'
    ],
    actionText: 'View credentials ↗'
  }
];
