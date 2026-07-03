import { Bell } from "lucide-react";
import { PageContainer } from "@/components/shared/PageContainer";
import { EmptyState } from "@/components/shared/EmptyState";

export function NotificationsPage() {
  return (
    <PageContainer
      title="Notifications"
      description="In-app alerts for action items, assignments, and due dates"
    >
      <EmptyState
        icon={<Bell className="h-6 w-6" />}
        title="No notifications yet"
        description="You'll receive notifications here when action items are assigned to you, due dates change, or items become overdue. Notification delivery is implemented in Phase 2."
      />
    </PageContainer>
  );
}
