import { prisma } from "../../config/database";
import { UpdateDecisionInput } from "./decisions.schemas";

export class DecisionsRepository {
  async findById(id: string) {
    return prisma.decision.findUnique({ where: { id }, include: { provenance: true } });
  }

  async findByMeeting(meetingId: string) {
    return prisma.decision.findMany({
      where: { meetingId, isDeleted: false },
      orderBy: { createdAt: "asc" },
      include: { provenance: true },
    });
  }

  async update(id: string, data: UpdateDecisionInput) {
    return prisma.decision.update({
      where: { id },
      data: {
        ...(data.statement && { statement: data.statement }),
        ...(data.participants && { participants: data.participants }),
      },
    });
  }

  async softDelete(id: string) {
    return prisma.decision.update({ where: { id }, data: { isDeleted: true } });
  }
}

export const decisionsRepository = new DecisionsRepository();
