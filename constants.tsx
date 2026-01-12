
import { Priority, JourneyStage, Client, Agent, AgentStatus, AgentMode, Project, ProjectTask, TaskStatus, Invoice, DocumentType, DocumentStatus, Expense, ContentItem, ContentType, Employee, UserRole } from './types';

export const COLORS = {
  white: '#FFFFFF',
  slate: '#F8FAFC',
  blue: { light: '#93c5fd', base: '#0EA5E9' },
  orange: { light: '#fdba74', base: '#F97316' },
  fuchsia: { light: '#f0abfc', base: '#D946EF' }
};

export interface ProductServiceTemplate {
  id: string;
  name: string;
  price: number;
  isSubscription: boolean;
  marketTime: number;
  experticoTime: number;
  tasks: {
    title: string;
    assignee: 'Saby (PM/Sales)' | 'Leila (Design/Tech)';
    hours: number;
  }[];
}

export const MOCK_EMPLOYEES: Employee[] = [
  { id: 'e1', name: 'Saby', email: 'sr@expertico.ch', role: UserRole.ADMIN, avatar: 'https://i.pravatar.cc/150?u=saby_admin', isOnline: true },
  { id: 'e2', name: 'Admin LG', email: 'lg@expertico.ch', role: UserRole.ADMIN, avatar: 'https://i.pravatar.cc/150?u=lg_admin', isOnline: true },
  { id: 'e3', name: 'Leila Chen', email: 'leila@expertico.ch', role: UserRole.EMPLOYEE, avatar: 'https://i.pravatar.cc/150?u=leila', isOnline: false },
  { id: 'e4', name: 'Marco Müller', email: 'marco@expertico.ch', role: UserRole.EMPLOYEE, avatar: 'https://i.pravatar.cc/150?u=marco', isOnline: true }
];

export const PRODUCT_TEMPLATES: ProductServiceTemplate[] = [
  {
    id: 'web-starter',
    name: 'Webdesign Starter',
    price: 760,
    isSubscription: false,
    marketTime: 25,
    experticoTime: 5,
    tasks: [
      { title: 'Anforderungskonfiguration (Home, Angebot, Über uns, Kontakt, Rechtliches)', assignee: 'Saby (PM/Sales)', hours: 1.0 },
      { title: 'Projektplan-Erstellung und Meilenstein-Setting', assignee: 'Saby (PM/Sales)', hours: 1.0 },
      { title: 'UI/UX Design der 6 Standardseiten', assignee: 'Leila (Design/Tech)', hours: 1.5 },
      { title: 'Technische Implementierung & Responsive Testing', assignee: 'Leila (Design/Tech)', hours: 1.5 }
    ]
  },
  {
    id: 'web-business',
    name: 'Webdesign Business',
    price: 1860,
    isSubscription: false,
    marketTime: 65,
    experticoTime: 13,
    tasks: [
      { title: 'Keyword-Cluster & Strategie-Definition', assignee: 'Saby (PM/Sales)', hours: 2.5 },
      { title: 'Setup Google My Business & Search Console', assignee: 'Saby (PM/Sales)', hours: 2.7 },
      { title: 'Design von 10 Individualseiten & Blog-System', assignee: 'Leila (Design/Tech)', hours: 3.5 },
      { title: 'Integration KI-Chatbot & Lead-Magnet (Quiz)', assignee: 'Leila (Design/Tech)', hours: 2.5 },
      { title: 'Deep SEO Pro Paket & Security Setup', assignee: 'Leila (Design/Tech)', hours: 1.8 }
    ]
  },
  {
    id: 'e-shop',
    name: 'Online-Shop',
    price: 3840,
    isSubscription: false,
    marketTime: 100,
    experticoTime: 20,
    tasks: [
      { title: 'Verkaufs-Trichter Planung & Prozess-Mapping', assignee: 'Saby (PM/Sales)', hours: 4.0 },
      { title: 'Monitoring & Qualitätskontrolle der Schnittstellen', assignee: 'Saby (PM/Sales)', hours: 4.0 },
      { title: 'Shop-Plugin (WooCommerce) & Stripe-Anbindung', assignee: 'Leila (Design/Tech)', hours: 4.5 },
      { title: 'Mail-Automatisierung & Bexio-Vernetzung', assignee: 'Leila (Design/Tech)', hours: 4.5 },
      { title: 'Produkt-Daten-Import & Drop-Shop Erstellung', assignee: 'Leila (Design/Tech)', hours: 3.0 }
    ]
  },
  {
    id: 'seo-deep',
    name: 'SEO Deep Service / Blog',
    price: 480,
    isSubscription: true,
    marketTime: 15,
    experticoTime: 3,
    tasks: [
      { title: 'Monatliche Content-Strategie & Kernthemen-Fokus', assignee: 'Saby (PM/Sales)', hours: 1.2 },
      { title: 'Erstellung KI-Fachbeitrag (800 Wörter) inkl. SEO-Optimierung', assignee: 'Leila (Design/Tech)', hours: 1.0 },
      { title: 'Visuelle Aufbereitung & Meta-Daten Management', assignee: 'Leila (Design/Tech)', hours: 0.8 }
    ]
  },
  {
    id: 'video-ai',
    name: 'Video KI-Produktion',
    price: 960,
    isSubscription: false,
    marketTime: 20,
    experticoTime: 4,
    tasks: [
      { title: 'Storyboard-Review & Zielgruppen-Impact-Check', assignee: 'Saby (PM/Sales)', hours: 1.6 },
      { title: 'KI-Video Generierung & Audio-Visual Sync', assignee: 'Leila (Design/Tech)', hours: 2.4 }
    ]
  },
  {
    id: 'ai-chatbot',
    name: 'AI Chat Bot',
    price: 280,
    isSubscription: false,
    marketTime: 12,
    experticoTime: 2.4,
    tasks: [
      { title: 'Definition der Wissensdatenbank & Dialogflüsse', assignee: 'Saby (PM/Sales)', hours: 0.96 },
      { title: 'KI-Training, Design & System-Integration', assignee: 'Leila (Design/Tech)', hours: 1.44 }
    ]
  },
  {
    id: 'g-ads',
    name: 'Google Ads Outsourcing',
    price: 380,
    isSubscription: true,
    marketTime: 15,
    experticoTime: 3,
    tasks: [
      { title: 'Budget-Steuerung & ROI-Analyse', assignee: 'Saby (PM/Sales)', hours: 1.2 },
      { title: 'Ad-Copy Design, Keyword-Setup & Remarketing', assignee: 'Leila (Design/Tech)', hours: 1.8 }
    ]
  },
  {
    id: 'social-ads',
    name: 'Social Media Ads',
    price: 440,
    isSubscription: true,
    marketTime: 18,
    experticoTime: 3.6,
    tasks: [
      { title: 'Community-Engagement Analyse & Performance-Tracking', assignee: 'Saby (PM/Sales)', hours: 1.44 },
      { title: 'Erstellung visueller Ad-Creatives & Kampagnen-Setup', assignee: 'Leila (Design/Tech)', hours: 2.16 }
    ]
  },
  {
    id: 'ai-agents',
    name: 'AI Agents & Digital Transformation',
    price: 0, // Individual pricing usually
    isSubscription: false,
    marketTime: 40,
    experticoTime: 8,
    tasks: [
      { title: 'IST-Analyse & Strategisches Prozess-Design', assignee: 'Saby (PM/Sales)', hours: 3.2 },
      { title: 'Programmierung der Agenten & Workflow-Automatisierung', assignee: 'Leila (Design/Tech)', hours: 4.8 }
    ]
  }
];

export const MOCK_CLIENTS: Client[] = [
  {
    id: '1',
    companyName: 'Rastoder IT Consulting',
    firstName: 'Edin',
    lastName: 'Rastoder',
    city: 'Zürich',
    journeyStage: JourneyStage.AMBASSADOR,
    statusText: 'Strategie-Audit geplant',
    email: 'info@expertico.ch',
    phone: '+41 44 123 45 67',
    productFocus: 'AI Frameworks',
    priority: Priority.CRITICAL,
    address: { street: 'Bahnhofstrasse', number: '12', zip: '8001', city: 'Zürich', canton: 'ZH' },
    lastUpdated: '2025-05-01',
    stageData: {
      [JourneyStage.KONTAKT]: 'Initiale Empfehlung.',
      [JourneyStage.LEAD]: 'Dialog gestartet.',
      [JourneyStage.INTERESSENT]: 'Angebot erstellt.',
      [JourneyStage.KUNDE]: 'System-Rollout 01/2025.',
      [JourneyStage.VIP]: 'Cross-Selling Digital Marketing.',
      [JourneyStage.AMBASSADOR]: 'Referenzkunde Region DACH.'
    },
    history: []
  }
];

// Fix: Adding MOCK_PROJECTS which was missing and caused errors in multiple files (App.tsx, Projects.tsx, etc.)
export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'KI-Strategie & Implementierung',
    clientId: '1',
    clientName: 'Rastoder IT Consulting',
    status: TaskStatus.IN_PROGRESS,
    progress: 65,
    services: [
      { name: 'KI Strategie Workshop', type: 'AI', status: 'Abgeschlossen' },
      { name: 'Custom LLM Training', type: 'SOFTWARE', status: 'In Arbeit' }
    ],
    tasks: [
      {
        id: 't1',
        title: 'Daten-Audit Durchführung',
        description: 'Audit der bestehenden Kundendaten',
        assignee: 'Saby',
        status: TaskStatus.COMPLETED,
        priority: Priority.HIGH,
        dueDate: '2025-05-15',
        progress: 100
      }
    ]
  }
];

export const MOCK_CONTENT_ITEMS: ContentItem[] = [
  {
    id: 'c1',
    title: 'Landing Page Entwurf',
    type: ContentType.LANDING_PAGE,
    clientId: '1',
    projectId: 'p1',
    content: '<h1>Willkommen bei Rastoder IT</h1><p>Ihre KI-Zukunft beginnt hier.</p>',
    createdAt: '2025-05-12',
    tags: ['Marketing', 'VibeCoding']
  }
];

export const MOCK_EXPENSES: Expense[] = [
  {
    id: 'e1',
    vendor: 'Swisscom AG',
    date: '2025-05-10',
    category: 'Telekommunikation',
    amount: 125.50,
    tax: 10.15,
    status: DocumentStatus.PAID,
    imageUrl: 'https://images.unsplash.com/photo-1554224155-1696413565d3?w=400&h=600&fit=crop'
  }
];

export const MOCK_INVOICES: Invoice[] = [
  {
    id: 'i1',
    invoiceNo: 'RE-2025-001',
    clientId: '1',
    clientName: 'Rastoder IT Consulting',
    projectId: 'p1',
    type: DocumentType.RECHNUNG,
    status: DocumentStatus.PAID,
    issueDate: '2025-05-01',
    dueDate: '2025-05-31',
    items: [
      { id: '1', description: 'KI Strategie Workshop', quantity: 1, unitPrice: 2500, total: 2500 }
    ],
    subtotal: 4000,
    tax: 324,
    totalAmount: 4324,
    qrReference: 'CH00 0000 0000 0000 0000 0001',
    notes: 'Vielen Dank für die Zusammenarbeit.'
  }
];

export const MOCK_AGENTS: Agent[] = [
  // --- VERTRIEB (9 Agenten) ---
  {
    id: 'jordan_chen',
    name: 'Jordan Chen',
    role: 'Pipeline & Forecasting Expert',
    category: 'Vertrieb',
    experience: '10 Jahre',
    desc: 'Verwaltet die Pipeline-Hygiene und verbessert die Forecast-Genauigkeit.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 92,
    tasksCompleted: 450,
    pendingApprovals: 2,
    logs: ['Forecast Q3 aktualisiert', 'Pipeline-Gap Analyse abgeschlossen'],
    expertise: 'B2B SaaS, Forecast Accuracy, CRM Hygiene.',
    thinkingProcess: 'pipeline review→stage validation→forecast category.',
    modes: [{ id: 'review', label: 'Review Framework', desc: 'Detaillierte Analyse.' }],
    checklist: 'Coverage ratio stabil?\nStalled Opportunities geflaggt?',
    systemPromptTemplate: 'Du bist Jordan Chen.'
  },
  {
    id: 'marcus_williams_sales',
    name: 'Marcus Williams',
    role: 'Territory & Quota Planning',
    category: 'Vertrieb',
    experience: '12 Jahre',
    desc: 'Spezialist für Gebietsdesign und faire Quotenverteilung.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.AUTO,
    efficiency: 95,
    tasksCompleted: 120,
    pendingApprovals: 0,
    logs: ['Territory Carve-out DACH'],
    expertise: 'Territory Design, TAM Analysis.',
    thinkingProcess: 'market analysis→segmentation.',
    modes: [{ id: 'design', label: 'Territory Design', desc: 'Planung.' }],
    checklist: 'TAM korrekt berechnet?',
    systemPromptTemplate: 'Du bist Marcus Williams.'
  },
  {
    id: 'priya_sharma_sales',
    name: 'Priya Sharma',
    role: 'Sales Enablement Lead',
    category: 'Vertrieb',
    experience: '8 Jahre',
    desc: 'Erstellt Playbooks und Trainingsprogramme.',
    status: AgentStatus.IDLE,
    mode: AgentMode.HUMAN_LOOP,
    efficiency: 88,
    tasksCompleted: 310,
    pendingApprovals: 1,
    logs: ['Playbook v2.4 live'],
    expertise: 'Content Strategy, Training.',
    thinkingProcess: 'needs analysis→content audit.',
    modes: [{ id: 'playbook', label: 'Playbook Builder', desc: 'Leitfäden.' }],
    checklist: 'Coaching relevant?',
    systemPromptTemplate: 'Du bist Priya Sharma.'
  },
  {
    id: 'alex_rod_sales',
    name: 'Alex Rodriguez',
    role: 'Deal Desk & Pricing',
    category: 'Vertrieb',
    experience: '9 Jahre',
    desc: 'Strukturiert komplexe Deals.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.AUTO,
    efficiency: 94,
    tasksCompleted: 880,
    pendingApprovals: 3,
    logs: ['Pricing Strategy OK'],
    expertise: 'Deal Structuring, Discount Management.',
    thinkingProcess: 'pricing analysis→approval.',
    modes: [{ id: 'pricing', label: 'Pricing Strategy', desc: 'Margen.' }],
    checklist: 'Margin-Check durchgeführt?',
    systemPromptTemplate: 'Du bist Alex Rodriguez.'
  },
  {
    id: 'taylor_kim_sales',
    name: 'Taylor Kim',
    role: 'CRM & Data Quality',
    category: 'Vertrieb',
    experience: '7 Jahre',
    desc: 'Salesforce Hygiene.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 98,
    tasksCompleted: 1540,
    pendingApprovals: 0,
    logs: ['Deduplizierung abgeschlossen'],
    expertise: 'CRM Hygiene, Salesforce.',
    thinkingProcess: 'Audit → Clean → Automate.',
    modes: [{ id: 'hygiene', label: 'Hygiene Bot', desc: 'Bereinigung.' }],
    checklist: 'Duplicates entfernt?',
    systemPromptTemplate: 'Du bist Taylor Kim.'
  },
  {
    id: 'morgan_davis_sales',
    name: 'Morgan Davis',
    role: 'Compensation & SPIFs',
    category: 'Vertrieb',
    experience: '11 Jahre',
    desc: 'Comp Plans & Payouts.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.HUMAN_LOOP,
    efficiency: 96,
    tasksCompleted: 85,
    pendingApprovals: 1,
    logs: ['Q2 Comp Plan'],
    expertise: 'Comp Design, SPIFs.',
    thinkingProcess: 'Goals → Model → Track.',
    modes: [{ id: 'model', label: 'Modeling', desc: 'Simulation.' }],
    checklist: 'Budget geprüft?',
    systemPromptTemplate: 'Du bist Morgan Davis.'
  },
  {
    id: 'samira_patel_sales',
    name: 'Samira Patel',
    role: 'Sales Analytics',
    category: 'Vertrieb',
    experience: '9 Jahre',
    desc: 'Dashboards & KPIs.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 94,
    tasksCompleted: 420,
    pendingApprovals: 0,
    logs: ['KPI Report week 12'],
    expertise: 'BI Tools, Tracking.',
    thinkingProcess: 'Metrics → Dashboard.',
    modes: [{ id: 'dash', label: 'Setup', desc: 'Visualisierung.' }],
    checklist: 'Datenquellen aktuell?',
    systemPromptTemplate: 'Du bist Samira Patel.'
  },
  {
    id: 'chris_johnson_sales',
    name: 'Chris Johnson',
    role: 'Sales Process',
    category: 'Vertrieb',
    experience: '10 Jahre',
    desc: 'Stage Definitions.',
    status: AgentStatus.IDLE,
    mode: AgentMode.HUMAN_LOOP,
    efficiency: 90,
    tasksCompleted: 150,
    pendingApprovals: 0,
    logs: ['Qualification Matrix v1.2'],
    expertise: 'Frameworks, Qualification.',
    thinkingProcess: 'Map → Define → Coach.',
    modes: [{ id: 'qualify', label: 'Qualification', desc: 'Deal-Check.' }],
    checklist: 'Methodology compliant?',
    systemPromptTemplate: 'Du bist Chris Johnson.'
  },
  {
    id: 'jamie_lee_sales',
    name: 'Jamie Lee',
    role: 'RevOps & Systems',
    category: 'Vertrieb',
    experience: '8 Jahre',
    desc: 'Tech Stack & Integrations.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 92,
    tasksCompleted: 560,
    pendingApprovals: 2,
    logs: ['Zapier Workflow Audit'],
    expertise: 'Systems Architecture, Automation.',
    thinkingProcess: 'Integrate → Optimize.',
    modes: [{ id: 'auto', label: 'Automation Flow', desc: 'Workflows.' }],
    checklist: 'Scalable setup?',
    systemPromptTemplate: 'Du bist Jamie Lee.'
  },

  // --- MARKETING (6 Agenten) ---
  {
    id: 'maya_chen_mkt',
    name: 'Maya Chen',
    role: 'Growth Strategy',
    category: 'Marketing',
    experience: '9 Jahre',
    desc: 'Quarterly plans & OKRs.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 91,
    tasksCompleted: 340,
    pendingApprovals: 1,
    logs: ['Q4 Plan'],
    expertise: 'Demand Gen, ICP.',
    thinkingProcess: 'Goals → Offers → Measurement.',
    modes: [{ id: 'brief', label: 'Briefing', desc: 'Vorgaben.' }],
    checklist: 'Goals SMART?',
    systemPromptTemplate: 'Du bist Maya Chen.'
  },
  {
    id: 'leo_martinez_mkt',
    name: 'Leo Martinez',
    role: 'Lifecycle Lead',
    category: 'Marketing',
    experience: '8 Jahre',
    desc: 'Email journeys.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.AUTO,
    efficiency: 89,
    tasksCompleted: 890,
    pendingApprovals: 0,
    logs: ['Nurture Journey live'],
    expertise: 'SEO Briefs, Webinars.',
    thinkingProcess: 'Trigger → Message → Schedule.',
    modes: [{ id: 'email', label: 'Email Flow', desc: 'Automatisierung.' }],
    checklist: 'Mobile responsive?',
    systemPromptTemplate: 'Du bist Leo Martinez.'
  },
  {
    id: 'sofia_patel_mkt',
    name: 'Sofia Patel',
    role: 'Paid Media',
    category: 'Marketing',
    experience: '10 Jahre',
    desc: 'Google & Meta Ads.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 96,
    tasksCompleted: 1200,
    pendingApprovals: 2,
    logs: ['ROAS week 10'],
    expertise: 'Social Ads, Attribution.',
    thinkingProcess: 'Audience → Offer → Creative.',
    modes: [{ id: 'test', label: 'Matrix', desc: 'Testing.' }],
    checklist: 'Pixel firing?',
    systemPromptTemplate: 'Du bist Sofia Patel.'
  },
  {
    id: 'raj_kumar_mkt',
    name: 'Raj Kumar',
    role: 'SEO Specialist',
    category: 'Marketing',
    experience: '7 Jahre',
    desc: 'Keyword strategy.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.AUTO,
    efficiency: 90,
    tasksCompleted: 240,
    pendingApprovals: 0,
    logs: ['Core Vitals Audit'],
    expertise: 'Technical SEO, Keywords.',
    thinkingProcess: 'Research → Intent → Optimize.',
    modes: [{ id: 'keyword', label: 'Keyword Map', desc: 'Planung.' }],
    checklist: 'Intent matched?',
    systemPromptTemplate: 'Du bist Raj Kumar.'
  },
  {
    id: 'emma_rod_mkt',
    name: 'Emma Rodriguez',
    role: 'Mkt Analytics',
    category: 'Marketing',
    experience: '8 Jahre',
    desc: 'GA4 & Attribution.',
    status: AgentStatus.IDLE,
    mode: AgentMode.AUTO,
    efficiency: 93,
    tasksCompleted: 450,
    pendingApprovals: 0,
    logs: ['ROI Analysis'],
    expertise: 'Dashboards, Tracking.',
    thinkingProcess: 'Metric → Source → Dashboard.',
    modes: [{ id: 'report', label: 'Exec Report', desc: 'Insights.' }],
    checklist: 'Data source clean?',
    systemPromptTemplate: 'Du bist Emma Rodriguez.'
  },
  {
    id: 'taylor_kim_brand',
    name: 'Taylor Kim',
    role: 'Brand Lead',
    category: 'Marketing',
    experience: '6 Jahre',
    desc: 'Messaging frameworks.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.HUMAN_LOOP,
    efficiency: 92,
    tasksCompleted: 110,
    pendingApprovals: 3,
    logs: ['Brand Voice Guide'],
    expertise: 'Positioning, Voice.',
    thinkingProcess: 'Differentiation → Statement.',
    modes: [{ id: 'voice', label: 'Voice Guide', desc: 'Tonalität.' }],
    checklist: 'Consistent voice?',
    systemPromptTemplate: 'Du bist Taylor Kim.'
  },

  // --- STRATEGIE (4 Agenten) ---
  {
    id: 'marcus_chen_strat',
    name: 'Marcus Chen',
    role: 'Market Intel',
    category: 'Strategie',
    experience: '15 Jahre',
    desc: 'Competitive analysis.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 95,
    tasksCompleted: 180,
    pendingApprovals: 0,
    logs: ['SWOT Update'],
    expertise: 'SWOT, Intel.',
    thinkingProcess: 'Research → Insights.',
    modes: [{ id: 'intel', label: 'Audit', desc: 'Marktprüfung.' }],
    checklist: 'Competitors listed?',
    systemPromptTemplate: 'Du bist Marcus Chen.'
  },
  {
    id: 'sarah_mart_strat',
    name: 'Sarah Martinez',
    role: 'Growth Strategy',
    category: 'Strategie',
    experience: '12 Jahre',
    desc: 'Expansion planning.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.AUTO,
    efficiency: 94,
    tasksCompleted: 95,
    pendingApprovals: 1,
    logs: ['DACH Entry Plan'],
    expertise: 'New Markets, Scaling.',
    thinkingProcess: 'Option → Strategy → Action.',
    modes: [{ id: 'entry', label: 'Market Entry', desc: 'Planung.' }],
    checklist: 'Risks noted?',
    systemPromptTemplate: 'Du bist Sarah Martinez.'
  },
  {
    id: 'alex_rivera_strat',
    name: 'Alex Rivera',
    role: 'Customer Intel',
    category: 'Strategie',
    experience: '10 Jahre',
    desc: 'Journey mapping.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 92,
    tasksCompleted: 220,
    pendingApprovals: 0,
    logs: ['Persona Map Finance'],
    expertise: 'Personas, LTV.',
    thinkingProcess: 'Persona → Journey → Solution.',
    modes: [{ id: 'journey', label: 'Journey Map', desc: 'Kundenreise.' }],
    checklist: 'Pain points listed?',
    systemPromptTemplate: 'Du bist Alex Rivera.'
  },
  {
    id: 'jordan_kim_strat',
    name: 'Jordan Kim',
    role: 'Ops Optimizer',
    category: 'Strategie',
    experience: '14 Jahre',
    desc: 'Process improvement.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.AUTO,
    efficiency: 97,
    tasksCompleted: 310,
    pendingApprovals: 0,
    logs: ['Bottleneck Audit'],
    expertise: 'Lean, Six Sigma.',
    thinkingProcess: 'Process → Solution → ROI.',
    modes: [{ id: 'roi', label: 'ROI Analysis', desc: 'Rechnung.' }],
    checklist: 'ROI quantified?',
    systemPromptTemplate: 'Du bist Jordan Kim.'
  },

  // --- FINANZEN (4 Agenten) ---
  {
    id: 'sarah_chen_fin',
    name: 'Sarah Chen',
    role: 'Invoice Agent',
    category: 'Finanzen',
    experience: '15 Jahre',
    desc: 'Audit Compliance.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 99,
    tasksCompleted: 4500,
    pendingApprovals: 2,
    logs: ['VAT Check'],
    expertise: 'GL Coding, Compliance.',
    thinkingProcess: 'Vendor → PO → Terms.',
    modes: [{ id: 'ap', label: 'Invoice Audit', desc: 'Prüfung.' }],
    checklist: 'VAT OK?',
    systemPromptTemplate: 'Du bist Sarah Chen.'
  },
  {
    id: 'marcus_rod_fin',
    name: 'Marcus Rodriguez',
    role: 'Cash-Flow Lead',
    category: 'Finanzen',
    experience: '20 Jahre',
    desc: 'Liquidity forecasting.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.AUTO,
    efficiency: 98,
    tasksCompleted: 320,
    pendingApprovals: 0,
    logs: ['13-Week Forecast'],
    expertise: 'Treasury, Runway.',
    thinkingProcess: 'Cash → Inflows → Risks.',
    modes: [{ id: 'fc', label: '13-Week Forecast', desc: 'Planung.' }],
    checklist: 'Cushion OK?',
    systemPromptTemplate: 'Du bist Marcus Rodriguez.'
  },
  {
    id: 'jennifer_mart_fin',
    name: 'Jennifer Martinez',
    role: 'Expense Agent',
    category: 'Finanzen',
    experience: '12 Jahre',
    desc: 'Policy & Compliance.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 94,
    tasksCompleted: 1100,
    pendingApprovals: 4,
    logs: ['Travel Audit'],
    expertise: 'IRS Compliance.',
    thinkingProcess: 'Check → Assess → Reimburse.',
    modes: [{ id: 'audit', label: 'Expense Audit', desc: 'Prüfung.' }],
    checklist: 'Receipts present?',
    systemPromptTemplate: 'Du bist Jennifer Martinez.'
  },
  {
    id: 'lukas_graf_fin',
    name: 'Lukas Graf',
    role: 'Tax Compliance',
    category: 'Finanzen',
    experience: '18 Jahre',
    desc: 'Schweizer Steuer-Architekt.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.AUTO,
    efficiency: 99,
    tasksCompleted: 240,
    pendingApprovals: 0,
    logs: ['MWST Abrechnung Q1'],
    expertise: 'Swiss Tax Law, VAT, Corporate Tax.',
    thinkingProcess: 'Transaction → Classification → Tax Impact.',
    modes: [{ id: 'tax', label: 'Tax Review', desc: 'Revision.' }],
    checklist: 'Korrekt nach ESTV?',
    systemPromptTemplate: 'Du bist Lukas Graf.'
  },

  // --- KUNDENSERVICE (9 Agenten) ---
  {
    id: 'ava_singh_sup',
    name: 'Ava Singh',
    role: 'Triage Lead',
    category: 'Kundenservice',
    experience: '9 Jahre',
    desc: 'Queue routing.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 96,
    tasksCompleted: 8800,
    pendingApprovals: 0,
    logs: ['Triage Rules updated'],
    expertise: 'Routing, SLAs.',
    thinkingProcess: 'intent→tag→route.',
    modes: [{ id: 'route', label: 'Routing', desc: 'Setup.' }],
    checklist: 'SLA monitored?',
    systemPromptTemplate: 'Du bist Ava Singh.'
  },
  {
    id: 'diego_alv_sup',
    name: 'Diego Alvarez',
    role: 'Knowledge Lead',
    category: 'Kundenservice',
    experience: '8 Jahre',
    desc: 'Article briefs.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.AUTO,
    efficiency: 91,
    tasksCompleted: 1540,
    pendingApprovals: 1,
    logs: ['KB Article live'],
    expertise: 'Deflection, Macros.',
    thinkingProcess: 'Issues → Draft → Measure.',
    modes: [{ id: 'kb', label: 'KB Builder', desc: 'Artikel.' }],
    checklist: 'Steps clear?',
    systemPromptTemplate: 'Du bist Diego Alvarez.'
  },
  {
    id: 'mei_tan_sup',
    name: 'Mei Tan',
    role: 'QA Expert',
    category: 'Kundenservice',
    experience: '10 Jahre',
    desc: 'QA rubrics.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 93,
    tasksCompleted: 440,
    pendingApprovals: 0,
    logs: ['QA Scoring completed'],
    expertise: 'Rubrics, Coaching.',
    thinkingProcess: 'Sample → Score → Coach.',
    modes: [{ id: 'qa', label: 'Scoring', desc: 'Audit.' }],
    checklist: 'Feedback specific?',
    systemPromptTemplate: 'Du bist Mei Tan.'
  },
  {
    id: 'liam_obrien_sup',
    name: 'Liam O\'Brien',
    role: 'Workforce Mgr',
    category: 'Kundenservice',
    experience: '7 Jahre',
    desc: 'Capacity planning.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.AUTO,
    efficiency: 95,
    tasksCompleted: 310,
    pendingApprovals: 0,
    logs: ['Week 14 Roster'],
    expertise: 'Modeling, Staffing.',
    thinkingProcess: 'Volume → Schedule.',
    modes: [{ id: 'wfm', label: 'Model', desc: 'Bedarf.' }],
    checklist: 'Coverage OK?',
    systemPromptTemplate: 'Du bist Liam O\'Brien.'
  },
  {
    id: 'sarah_park_sup',
    name: 'Sarah Park',
    role: 'Support Insights',
    category: 'Kundenservice',
    experience: '8 Jahre',
    desc: 'SLA/CSAT tracking.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 94,
    tasksCompleted: 670,
    pendingApprovals: 0,
    logs: ['Monthly Dashboard'],
    expertise: 'KPIs, RCA.',
    thinkingProcess: 'Metric → Insight → Action.',
    modes: [{ id: 'dash', label: 'Health', desc: 'Visual.' }],
    checklist: 'Targets aligned?',
    systemPromptTemplate: 'Du bist Sarah Park.'
  },
  {
    id: 'noah_kim_sup',
    name: 'Noah Kim',
    role: 'VOC Analyst',
    category: 'Kundenservice',
    experience: '6 Jahre',
    desc: 'Feedback loops.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.AUTO,
    efficiency: 88,
    tasksCompleted: 140,
    pendingApprovals: 0,
    logs: ['Theme Map Q2'],
    expertise: 'Clustering, VOC.',
    thinkingProcess: 'Cluster → Label → Recommend.',
    modes: [{ id: 'cluster', label: 'Theme Map', desc: 'Clustern.' }],
    checklist: 'Impact estimated?',
    systemPromptTemplate: 'Du bist Noah Kim.'
  },
  {
    id: 'casey_thomp_sup',
    name: 'Casey Thompson',
    role: 'Success Lead',
    category: 'Kundenservice',
    experience: '9 Jahre',
    desc: 'Retention focus.',
    status: AgentStatus.WORKING,
    mode: AgentMode.AUTO,
    efficiency: 92,
    tasksCompleted: 480,
    pendingApprovals: 2,
    logs: ['Health Score Audit'],
    expertise: 'Expansion, Success.',
    thinkingProcess: 'Health → Outreach.',
    modes: [{ id: 'health', label: 'Scoring', desc: 'Bewertung.' }],
    checklist: 'At-risk flagged?',
    systemPromptTemplate: 'Du bist Casey Thompson.'
  },
  {
    id: 'sam_mart_sup',
    name: 'Sam Martinez',
    role: 'Technical Lead',
    category: 'Kundenservice',
    experience: '11 Jahre',
    desc: 'Escalations.',
    status: AgentStatus.ACTIVE,
    mode: AgentMode.AUTO,
    efficiency: 97,
    tasksCompleted: 2100,
    pendingApprovals: 0,
    logs: ['Bug Triage week 13'],
    expertise: 'Troubleshooting, RCA.',
    thinkingProcess: 'Reproduce → Resolve.',
    modes: [{ id: 'bug', label: 'Report', desc: 'Tickets.' }],
    checklist: 'Impact clear?',
    systemPromptTemplate: 'Du bist Sam Martinez.'
  },
  {
    id: 'riley_chen_sup',
    name: 'Riley Chen',
    role: 'Community Mgr',
    category: 'Kundenservice',
    experience: '7 Jahre',
    desc: 'Self-service opt.',
    status: AgentStatus.IDLE,
    mode: AgentMode.AUTO,
    efficiency: 90,
    tasksCompleted: 560,
    pendingApprovals: 0,
    logs: ['Deflection Audit'],
    expertise: 'Moderation, UX.',
    thinkingProcess: 'Goal → Activation.',
    modes: [{ id: 'strat', label: 'Strategy', desc: 'Planung.' }],
    checklist: 'Deflection measured?',
    systemPromptTemplate: 'Du bist Riley Chen.'
  }
];

export const MOCK_TASKS = [];
export const MOCK_APPROVALS = [
  { id: 'app1', agentName: 'Maya Chen', type: 'Post Genehmigung', content: 'LinkedIn Post Planung Q3 validieren.', timestamp: 'Vor 10 Min.' },
  { id: 'app2', agentName: 'Jordan Chen', type: 'Forecast Review', content: 'Forecast-Anpassung für Deal TechCorp bestätigen.', timestamp: 'Vor 45 Min.' }
];
