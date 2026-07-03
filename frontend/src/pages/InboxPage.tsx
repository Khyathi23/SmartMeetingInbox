import { Inbox, UserX, GitMerge, AlertOctagon } from "lucide-react";
import { PageContainer } from "@/components/shared/PageContainer";
import { EmptyState } from "@/components/shared/EmptyState";
import { cn } from "@/utils/cn";

const sections = [
  {
    id: "my-actions",
    label: "My Actions",
    icon: Inbox,
    description: "Actions assigned to you",
    accent: "indigo",
  },
  {
    id: "unassigned",
    label: "Unassigned",
    icon: UserX,
    description: "Actions without an owner",
    accent: "amber",
  },
  {
    id: "follow-ups",
    label: "Follow-ups",
    icon: GitMerge,
    description: "Follow-ups created from decisions",
    accent: "sky",
  },
  {
    id: "overdue",
    label: "Overdue",
    icon: AlertOctagon,
    description: "Past their due date",
    accent: "red",
  },
] as const;

const accentMap: Record<string, string> = {
  indigo: "text-indigo-400 bg-indigo-500/10",
  amber: "text-amber-400 bg-amber-500/10",
  sky: "text-sky-400 bg-sky-500/10",
  red: "text-red-400 bg-red-500/10",
};

export function InboxPage() {
  // Phase 2: fetch from inboxApi.get() and populate each section
  const sectionData: Record<string, unknown[]> = {
    "my-actions": [],
    unassigned: [],
    "follow-ups": [],
    overdue: [],
  };

  return (
    <PageContainer
      title="Inbox"
      description="Your personal action item dashboard"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {sections.map(({ id, label, icon: Icon, description, accent }) => {
          const items = sectionData[id];
          return (
            <div key={id} className="glass rounded-xl overflow-hidden">
              {/* Section header */}
              <div className="flex items-center gap-3 border-b border-white/8 px-5 py-4">
                <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg", accentMap[accent])}>
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">{label}</h2>
                  <p className="text-xs text-muted-foreground">{description}</p>
                </div>
                <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-xs font-medium text-muted-foreground">
                  {items.length}
                </span>
              </div>

              {/* Items list */}
              <div className="p-4">
                {items.length === 0 ? (
                  <EmptyState
                    title="All clear"
                    description="No items in this section"
                    className="border-0 py-8"
                  />
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </PageContainer>
  );
}
