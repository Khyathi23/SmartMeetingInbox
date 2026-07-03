import { actionsRepository } from "./actions.repository";
import { UpdateActionItemInput, AddCommentInput } from "./actions.schemas";
import { AppError } from "../../middleware/errorHandler";

export class ActionsService {
  async getActionItem(id: string) {
    const item = await actionsRepository.findById(id);
    if (!item || item.isDeleted) {
      throw new AppError(404, "Action item not found", "ACTION_ITEM_NOT_FOUND");
    }
    return item;
  }

  async getActionsByMeeting(meetingId: string) {
    return actionsRepository.findByMeeting(meetingId);
  }

  async updateActionItem(id: string, data: UpdateActionItemInput) {
    await this.getActionItem(id);
    return actionsRepository.update(id, data);
  }

  async deleteActionItem(id: string) {
    await this.getActionItem(id);
    return actionsRepository.softDelete(id);
  }

  async addComment(actionItemId: string, data: AddCommentInput) {
    await this.getActionItem(actionItemId);
    return actionsRepository.addComment(actionItemId, data);
  }
}

export const actionsService = new ActionsService();
