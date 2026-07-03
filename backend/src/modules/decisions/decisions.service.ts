import { decisionsRepository } from "./decisions.repository";
import { UpdateDecisionInput } from "./decisions.schemas";
import { AppError } from "../../middleware/errorHandler";

export class DecisionsService {
  async getDecision(id: string) {
    const decision = await decisionsRepository.findById(id);
    if (!decision || decision.isDeleted) {
      throw new AppError(404, "Decision not found", "DECISION_NOT_FOUND");
    }
    return decision;
  }

  async updateDecision(id: string, data: UpdateDecisionInput) {
    await this.getDecision(id);
    return decisionsRepository.update(id, data);
  }

  async deleteDecision(id: string) {
    await this.getDecision(id);
    return decisionsRepository.softDelete(id);
  }
}

export const decisionsService = new DecisionsService();
