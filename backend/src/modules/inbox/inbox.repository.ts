import { prisma } from "../../config/database";

export class InboxRepository {
  async getMyActions(owner: string) {
    return prisma.actionItem.findMany({
      where: { owner, isDeleted: false, status: { not: "DONE" } },
      orderBy: { dueDate: "asc" },
      include: { meeting: { select: { id: true, title: true } } },
    });
  }

  async getUnassignedActions() {
    return prisma.actionItem.findMany({
      where: { owner: null, isDeleted: false, status: { not: "DONE" } },
      orderBy: { createdAt: "desc" },
      include: { meeting: { select: { id: true, title: true } } },
    });
  }

  async getOverdueActions() {
    return prisma.actionItem.findMany({
      where: {
        isDeleted: false,
        status: { not: "DONE" },
        dueDate: { lt: new Date() },
      },
      orderBy: { dueDate: "asc" },
      include: { meeting: { select: { id: true, title: true } } },
    });
  }

  async getDueThisWeek(owner?: string) {
    const now = new Date();
    const endOfWeek = new Date(now);
    endOfWeek.setDate(now.getDate() + 7);

    return prisma.actionItem.findMany({
      where: {
        isDeleted: false,
        status: { not: "DONE" },
        dueDate: { gte: now, lte: endOfWeek },
        ...(owner && { owner }),
      },
      orderBy: { dueDate: "asc" },
      include: { meeting: { select: { id: true, title: true } } },
    });
  }
}

export const inboxRepository = new InboxRepository();
