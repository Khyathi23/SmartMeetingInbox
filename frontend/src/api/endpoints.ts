import { apiClient } from "./client";
import type {
  Meeting,
  ActionItem,
  Decision,
  Risk,
  ExtractionRun,
  InboxData,
  AuditLog,
  ApiResponse,
} from "@/types";

// ─── Meetings ───────────────────────────────

export const meetingsApi = {
  list: () =>
    apiClient.get<ApiResponse<Meeting[]>>("/meetings").then((r) => r.data.data),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Meeting>>(`/meetings/${id}`).then((r) => r.data.data),

  create: (body: Omit<Meeting, "id" | "createdAt" | "updatedAt" | "_count">) =>
    apiClient.post<ApiResponse<Meeting>>("/meetings", body).then((r) => r.data.data),

  update: (id: string, body: Partial<Meeting>) =>
    apiClient.put<ApiResponse<Meeting>>(`/meetings/${id}`, body).then((r) => r.data.data),

  delete: (id: string) => apiClient.delete(`/meetings/${id}`),

  triggerExtraction: (id: string) =>
    apiClient
      .post<ApiResponse<ExtractionRun>>(`/meetings/${id}/extract`)
      .then((r) => r.data.data),

  getActionItems: (id: string) =>
    apiClient
      .get<ApiResponse<ActionItem[]>>(`/meetings/${id}/actions`)
      .then((r) => r.data.data),

  getDecisions: (id: string) =>
    apiClient
      .get<ApiResponse<Decision[]>>(`/meetings/${id}/decisions`)
      .then((r) => r.data.data),

  getRisks: (id: string) =>
    apiClient.get<ApiResponse<Risk[]>>(`/meetings/${id}/risks`).then((r) => r.data.data),
};

// ─── Actions ────────────────────────────────

export const actionsApi = {
  update: (id: string, body: Partial<ActionItem>) =>
    apiClient
      .patch<ApiResponse<ActionItem>>(`/actions/${id}`, body)
      .then((r) => r.data.data),

  delete: (id: string) => apiClient.delete(`/actions/${id}`),

  addComment: (id: string, body: { author: string; body: string }) =>
    apiClient.post(`/actions/${id}/comments`, body).then((r) => r.data.data),
};

// ─── Decisions ──────────────────────────────

export const decisionsApi = {
  update: (id: string, body: Partial<Decision>) =>
    apiClient
      .patch<ApiResponse<Decision>>(`/decisions/${id}`, body)
      .then((r) => r.data.data),

  delete: (id: string) => apiClient.delete(`/decisions/${id}`),
};

// ─── Risks ──────────────────────────────────

export const risksApi = {
  update: (id: string, body: Partial<Risk>) =>
    apiClient.patch<ApiResponse<Risk>>(`/risks/${id}`, body).then((r) => r.data.data),

  delete: (id: string) => apiClient.delete(`/risks/${id}`),
};

// ─── Inbox ──────────────────────────────────

export const inboxApi = {
  get: (owner?: string) =>
    apiClient
      .get<ApiResponse<InboxData>>("/inbox", { params: owner ? { owner } : {} })
      .then((r) => r.data.data),
};

// ─── Audit / History ────────────────────────

export const historyApi = {
  getForMeeting: (meetingId: string) =>
    apiClient
      .get<ApiResponse<AuditLog[]>>("/history", { params: { meetingId } })
      .then((r) => r.data.data),
};
