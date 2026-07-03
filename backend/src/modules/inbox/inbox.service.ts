import { inboxRepository } from "./inbox.repository";

export class InboxService {
  async getInbox(owner?: string) {
    const [myActions, unassigned, overdue, dueThisWeek] = await Promise.all([
      owner ? inboxRepository.getMyActions(owner) : Promise.resolve([]),
      inboxRepository.getUnassignedActions(),
      inboxRepository.getOverdueActions(),
      inboxRepository.getDueThisWeek(owner),
    ]);

    return { myActions, unassigned, overdue, dueThisWeek };
  }
}

export const inboxService = new InboxService();
