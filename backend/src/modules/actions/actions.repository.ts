import { prisma } from "../../config/database";
import { UpdateActionItemInput, AddCommentInput } from "./actions.schemas";

export class ActionsRepository {
  async findById(id: string) {
    return prisma.actionItem.findUnique({
      where: { id },
      include: { provenance: true, comments: { orderBy: { createdAt: "asc" } } },
    });
  }

  async findByMeeting(meetingId: string) {
    return prisma.actionItem.findMany({
      where: { meetingId, isDeleted: false },
      orderBy: { createdAt: "asc" },
      include: { provenance: true },
    });
  }

  async update(id: string, data: UpdateActionItemInput) {
    return prisma.actionItem.update({
      where: { id },
      data: {
        ...(data.taskText !== undefined && { taskText: data.taskText }),
        ...(data.owner !== undefined && { owner: data.owner }),
        ...(data.dueDate !== undefined && {
          dueDate: data.dueDate ? new Date(data.dueDate) : null,
        }),
        ...(data.status !== undefined && { status: data.status }),
        ...(data.ownerLocked !== undefined && { ownerLocked: data.ownerLocked }),
        ...(data.dueLocked !== undefined && { dueLocked: data.dueLocked }),
        ...(data.textLocked !== undefined && { textLocked: data.textLocked }),
      },
    });
  }

  async softDelete(id: string) {
    return prisma.actionItem.update({
      where: { id },
      data: { isDeleted: true },
    });
  }

  async addComment(actionItemId: string, data: AddCommentInput) {
    return prisma.comment.create({
      data: { actionItemId, author: data.author, body: data.body },
    });
  }
}

export const actionsRepository = new ActionsRepository();
