
export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum TaskStatus {
  PLANNED = 'PLANNED',
  IN_PROGRESS = 'IN_PROGRESS',
  DELEGATED = 'DELEGATED',
  COMPLETED = 'COMPLETED'
}

export enum JourneyStage {
  KONTAKT = 'Kontakt',
  LEAD = 'Lead',
  INTERESSENT = 'Interessent',
  KUNDE = 'Kunde',
  VIP = 'VIP',
  AMBASSADOR = 'Ambassador'
}

export enum DocumentType {
  OFFERTE = 'Offerte',
  RECHNUNG = 'Rechnung',
  MAHNUNG = 'Mahnung',
  GUTSCHRIFT = 'Gutschrift',
  AUSGABE = 'Ausgabe'
}

export enum DocumentStatus {
  DRAFT = 'Entwurf',
  SENT = 'Gesendet',
  PARTIAL = 'Teilweise bezahlt',
  PAID = 'Bezahlt',
  OVERDUE = 'Überfällig',
  CANCELLED = 'Storniert',
  SCANNED = 'Gescannt'
}

export enum ContentType {
  LANDING_PAGE = 'Landing Page',
  FORM = 'Formular',
  BLOG = 'Blogbeitrag',
  POST = 'Social Post',
  MARKETING_TOOL = 'Marketing Tool'
}

export enum UserRole {
  ADMIN = 'Administrator',
  EMPLOYEE = 'Mitarbeiter'
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  isOnline: boolean;
}

export interface ContentItem {
  id: string;
  title: string;
  type: ContentType;
  clientId?: string;
  projectId?: string;
  content: string; // HTML, JSON, or Markdown
  createdAt: string;
  tags: string[];
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Expense {
  id: string;
  vendor: string;
  date: string;
  category: string;
  amount: number;
  tax: number;
  status: DocumentStatus;
  imageUrl?: string;
}

export interface Invoice {
  id: string;
  invoiceNo: string;
  clientId: string;
  clientName: string;
  projectId?: string;
  type: DocumentType;
  status: DocumentStatus;
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  totalAmount: number;
  qrReference: string;
  notes?: string;
}

export enum AgentMode {
  AUTO = 'auto',
  HUMAN_LOOP = 'human-loop'
}

export enum AgentStatus {
  ACTIVE = 'active',
  WORKING = 'working',
  IDLE = 'idle',
  ERROR = 'error'
}

export interface Interaction {
  id: string;
  type: 'Email' | 'WhatsApp' | 'Call' | 'Meeting';
  content: string;
  timestamp: string;
  source: 'Gmail' | 'Twilio' | 'Calendar';
}

export interface Client {
  id: string;
  companyName?: string;
  firstName: string;
  lastName: string;
  city: string;
  journeyStage: JourneyStage;
  statusText: string;
  email: string;
  phone: string;
  productFocus: string;
  priority: Priority;
  address: { street: string; number: string; zip: string; city: string; canton: string };
  lastUpdated: string;
  stageData: Record<JourneyStage, string>;
  history: Interaction[];
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  category: 'Vertrieb' | 'Kundenservice' | 'Strategie' | 'Marketing' | 'Finanzen';
  experience: string;
  desc: string;
  status: AgentStatus;
  mode: AgentMode;
  efficiency: number;
  tasksCompleted: number;
  pendingApprovals: number;
  logs: string[];
  expertise: string;
  thinkingProcess: string;
  modes: { id: string; label: string; desc: string }[];
  checklist: string;
  systemPromptTemplate: string;
}

export interface ProjectTask {
  id: string;
  title: string;
  description: string;
  assignee: string;
  agentId?: string;
  status: TaskStatus;
  priority: Priority;
  dueDate: string;
  progress: number;
}

export interface Project {
  id: string;
  title: string;
  clientId: string;
  clientName: string;
  status: TaskStatus;
  progress: number;
  services: { name: string; type: 'AI' | 'WEB' | 'MARKETING' | 'SOFTWARE'; status: string }[];
  tasks: ProjectTask[];
}
