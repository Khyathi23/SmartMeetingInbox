// ─────────────────────────────────────────────
// Domain Types
// ─────────────────────────────────────────────

export interface Participant {
  name: string;
  email?: string;
}

export interface Attachment {
  name: string;
  url: string;
}

export interface Meeting {
  id: string;
  title: string;
  dateTime: string;
  participants: Participant[];
  rawContent: string;
  attachments: Attachment[];
  createdAt: string;
  updatedAt: string;
  _count?: {
    actionItems: number;
    decisions: number;
    risks: number;
  };
}

export type ActionItemStatus = "OPEN" | "IN_PROGRESS" | "DONE";

export interface ActionItem {
  id: string;
  meetingId: string;
  extractionRunId?: string;
  taskText: string;
  owner?: string | null;
  dueDate?: string | null;
  status: ActionItemStatus;
  semanticKey?: string | null;
  confidence?: number | null;
  ownerLocked: boolean;
  dueLocked: boolean;
  textLocked: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  provenance?: Provenance[];
  comments?: Comment[];
  meeting?: Pick<Meeting, "id" | "title">;
}

export interface Decision {
  id: string;
  meetingId: string;
  extractionRunId?: string;
  statement: string;
  participants: string[];
  confidence?: number | null;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  provenance?: Provenance[];
}

export type RiskSeverity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface Risk {
  id: string;
  meetingId: string;
  extractionRunId?: string;
  riskText: string;
  severity: RiskSeverity;
  confidence?: number | null;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  provenance?: Provenance[];
}

export type ExtractionRunStatus = "PENDING" | "RUNNING" | "COMPLETED" | "FAILED";

export interface ExtractionRun {
  id: string;
  meetingId: string;
  runNumber: number;
  status: ExtractionRunStatus;
  summary?: {
    added: number;
    updated: number;
    ignored: number;
  } | null;
  startedAt: string;
  completedAt?: string | null;
  createdAt: string;
}

export interface Provenance {
  id: string;
  extractionRunId: string;
  entityType: "ACTION_ITEM" | "DECISION" | "RISK";
  entityId: string;
  sourceText: string;
  sourceStart: number;
  sourceEnd: number;
  confidence?: number | null;
  createdAt: string;
}

export interface Comment {
  id: string;
  actionItemId: string;
  author: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export type AuditAction =
  | "CREATED"
  | "UPDATED"
  | "DELETED"
  | "LOCKED"
  | "UNLOCKED"
  | "EXTRACTION_SKIPPED";

export interface AuditLog {
  id: string;
  meetingId?: string | null;
  entityType: "ACTION_ITEM" | "DECISION" | "RISK";
  entityId: string;
  action: AuditAction;
  before?: Record<string, unknown> | null;
  after?: Record<string, unknown> | null;
  actorType: "USER" | "SYSTEM" | "AI";
  actorId?: string | null;
  createdAt: string;
}

// ─────────────────────────────────────────────
// API Response Types
// ─────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
}

export interface InboxData {
  myActions: ActionItem[];
  unassigned: ActionItem[];
  overdue: ActionItem[];
  dueThisWeek: ActionItem[];
}

// ─────────────────────────────────────────────
// UI Types
// ─────────────────────────────────────────────

export interface NavigationItem {
  label: string;
  path: string;
  icon: string;
}
