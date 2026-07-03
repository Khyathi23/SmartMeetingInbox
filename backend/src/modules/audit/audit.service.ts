import { auditRepository, CreateAuditLogInput } from "./audit.repository";

export class AuditService {
  async log(data: CreateAuditLogInput) {
    return auditRepository.create(data);
  }

  async getHistoryForMeeting(meetingId: string) {
    return auditRepository.findByMeeting(meetingId);
  }

  async getHistoryForEntity(entityType: string, entityId: string) {
    // Phase 2: will validate entityType against EntityType enum
    return auditRepository.findByEntity(entityType as any, entityId);
  }
}

export const auditService = new AuditService();
