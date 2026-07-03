import { meetingsRepository } from "./meetings.repository";
import { CreateMeetingInput, UpdateMeetingInput } from "./meetings.schemas";
import { AppError } from "../../middleware/errorHandler";

export class MeetingsService {
  async listMeetings() {
    return meetingsRepository.findAll();
  }

  async getMeetingById(id: string) {
    const meeting = await meetingsRepository.findById(id);
    if (!meeting) {
      throw new AppError(404, "Meeting not found", "MEETING_NOT_FOUND");
    }
    return meeting;
  }

  async createMeeting(data: CreateMeetingInput) {
    return meetingsRepository.create(data);
  }

  async updateMeeting(id: string, data: UpdateMeetingInput) {
    await this.getMeetingById(id); // ensures existence
    return meetingsRepository.update(id, data);
  }

  async deleteMeeting(id: string) {
    await this.getMeetingById(id); // ensures existence
    return meetingsRepository.delete(id);
  }
}

export const meetingsService = new MeetingsService();
