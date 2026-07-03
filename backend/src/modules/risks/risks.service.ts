import { risksRepository } from "./risks.repository";
import { UpdateRiskInput } from "./risks.schemas";
import { AppError } from "../../middleware/errorHandler";

export class RisksService {
  async getRisk(id: string) {
    const risk = await risksRepository.findById(id);
    if (!risk || risk.isDeleted) {
      throw new AppError(404, "Risk not found", "RISK_NOT_FOUND");
    }
    return risk;
  }

  async updateRisk(id: string, data: UpdateRiskInput) {
    await this.getRisk(id);
    return risksRepository.update(id, data);
  }

  async deleteRisk(id: string) {
    await this.getRisk(id);
    return risksRepository.softDelete(id);
  }
}

export const risksService = new RisksService();
