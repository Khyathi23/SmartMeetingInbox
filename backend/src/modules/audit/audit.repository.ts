import { prisma } from "../../config/database";
import { EntityType, AuditAction, ActorType, Prisma } from "@prisma/client";

export interface CreateAuditLogInput {
  meetingId?: string;
  entityType: EntityType;
  entityId: string;
  action: AuditAction;
  before?: Record<string, unknown>;
  after?: Record<string, unknown>;
  actorType?: ActorType;
  actorId?: string;
}

export class AuditRepository {
  async create(data: CreateAuditLogInput) {
    return prisma.auditLog.create({
      data: {
        meetingId: data.meetingId,
        entityType: data.entityType,
        entityId: data.entityId,
        action: data.action,
        before: (data.before ?? {}) as Prisma.InputJsonValue,
        after: (data.after ?? {}) as Prisma.InputJsonValue,
        actorType: data.actorType ?? "SYSTEM",
        actorId: data.actorId,
      },
    });
  }

  async findByEntity(entityType: EntityType, entityId: string) {
    return prisma.auditLog.findMany({
      where: { entityType, entityId },
      orderBy: { createdAt: "desc" },
    });
  }

  async findByMeeting(meetingId: string) {
    return prisma.auditLog.findMany({
      where: { meetingId },
      orderBy: { createdAt: "desc" },
    });
  }
}

export const auditRepository = new AuditRepository();
