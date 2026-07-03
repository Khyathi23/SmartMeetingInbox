import { extractionRepository } from "./extraction.repository";
import { meetingsRepository } from "../meetings/meetings.repository";
import { AppError } from "../../middleware/errorHandler";
import { logger } from "../../shared/utils/logger";

export class ExtractionService {
  /**
   * Triggers an AI extraction run for a given meeting.
   * Phase 1: Creates the run record and returns it.
   * Phase 2: Will invoke the AI pipeline and run matching logic.
   */
  async triggerExtraction(meetingId: string) {
    const meeting = await meetingsRepository.findById(meetingId);
    if (!meeting) {
      throw new AppError(404, "Meeting not found", "MEETING_NOT_FOUND");
    }

    const runNumber = await extractionRepository.getNextRunNumber(meetingId);
    const run = await extractionRepository.createRun(meetingId, runNumber);

    logger.info(`Extraction run #${runNumber} created for meeting ${meetingId}`, {
      runId: run.id,
    });

    // Phase 2: kick off the extraction pipeline here
    // await extractionPipeline.run(run.id, meeting.rawContent);

    return run;
  }

  async getRunsForMeeting(meetingId: string) {
    return extractionRepository.findRunsByMeeting(meetingId);
  }
}

export const extractionService = new ExtractionService();
