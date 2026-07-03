import { prisma } from "../../config/database";

export class ExtractionRepository {
  async getNextRunNumber(meetingId: string): Promise<number> {
    const lastRun = await prisma.extractionRun.findFirst({
      where: { meetingId },
      orderBy: { runNumber: "desc" },
    });
    return (lastRun?.runNumber ?? 0) + 1;
  }

  async createRun(meetingId: string, runNumber: number) {
    return prisma.extractionRun.create({
      data: { meetingId, runNumber, status: "PENDING" },
    });
  }

  async updateRunStatus(
    id: string,
    status: "RUNNING" | "COMPLETED" | "FAILED",
    summary?: { added: number; updated: number; ignored: number }
  ) {
    return prisma.extractionRun.update({
      where: { id },
      data: {
        status,
        ...(summary && { summary }),
        ...(status === "COMPLETED" || status === "FAILED"
          ? { completedAt: new Date() }
          : {}),
      },
    });
  }

  async findRunsByMeeting(meetingId: string) {
    return prisma.extractionRun.findMany({
      where: { meetingId },
      orderBy: { runNumber: "desc" },
    });
  }
}

export const extractionRepository = new ExtractionRepository();
