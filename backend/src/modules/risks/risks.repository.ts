import { prisma } from "../../config/database";
import { UpdateRiskInput } from "./risks.schemas";

export class RisksRepository {
  async findById(id: string) {
    return prisma.risk.findUnique({ where: { id }, include: { provenance: true } });
  }

  async findByMeeting(meetingId: string) {
    return prisma.risk.findMany({
      where: { meetingId, isDeleted: false },
      orderBy: { createdAt: "asc" },
      include: { provenance: true },
    });
  }

  async update(id: string, data: UpdateRiskInput) {
    return prisma.risk.update({ where: { id }, data });
  }

  async softDelete(id: string) {
    return prisma.risk.update({ where: { id }, data: { isDeleted: true } });
  }
}

export const risksRepository = new RisksRepository();
