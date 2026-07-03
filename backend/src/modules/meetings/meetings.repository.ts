import { prisma } from "../../config/database";
import { CreateMeetingInput, UpdateMeetingInput } from "./meetings.schemas";

export class MeetingsRepository {
  async findAll() {
    return prisma.meeting.findMany({
      orderBy: { dateTime: "desc" },
      include: {
        _count: {
          select: { actionItems: true },
        },
      },
    });
  }

  async findById(id: string) {
    return prisma.meeting.findUnique({
      where: { id },
      include: {
        extractionRuns: {
          orderBy: { runNumber: "desc" },
          take: 1,
        },
        _count: {
          select: {
            actionItems: true,
            decisions: true,
            risks: true,
          },
        },
      },
    });
  }

  async create(data: CreateMeetingInput) {
    return prisma.meeting.create({
      data: {
        title: data.title,
        dateTime: new Date(data.dateTime),
        participants: data.participants,
        rawContent: data.rawContent,
        attachments: data.attachments ?? [],
      },
    });
  }

  async update(id: string, data: UpdateMeetingInput) {
    return prisma.meeting.update({
      where: { id },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.dateTime && { dateTime: new Date(data.dateTime) }),
        ...(data.participants && { participants: data.participants }),
        ...(data.rawContent && { rawContent: data.rawContent }),
        ...(data.attachments && { attachments: data.attachments }),
      },
    });
  }

  async delete(id: string) {
    return prisma.meeting.delete({ where: { id } });
  }
}

export const meetingsRepository = new MeetingsRepository();
