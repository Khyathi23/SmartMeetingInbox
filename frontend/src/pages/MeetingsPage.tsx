import { Link } from "react-router-dom";
import { Plus, CalendarDays, Users, ListChecks, Clock } from "lucide-react";
import { PageContainer } from "@/components/shared/PageContainer";
import { EmptyState } from "@/components/shared/EmptyState";
import { cn } from "@/utils/cn";

function NewMeetingButton() {
  return (
    <Link
      to="/meetings/new"
      id="new-meeting-btn"
      className={cn(
        "inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2",
        "text-sm font-medium text-white shadow-lg shadow-indigo-900/30",
        "transition-all duration-150 hover:bg-indigo-500 hover:shadow-indigo-900/40",
        "active:scale-95"
      )}
    >
      <Plus className="h-4 w-4" />
      New Meeting
    </Link>
  );
}

export function MeetingsPage() {
  // Phase 2: fetch meetings from API and populate table
  const meetings: unknown[] = [];

  return (
    <PageContainer
      title="Meetings"
      description="All your meeting notes and transcripts in one place"
      actions={<NewMeetingButton />}
    >
      {meetings.length === 0 ? (
        <EmptyState
          icon={<CalendarDays className="h-6 w-6" />}
          title="No meetings yet"
          description="Create your first meeting to start extracting action items, decisions, and risks from your transcripts."
          action={<NewMeetingButton />}
        />
      ) : (
        <div className="glass rounded-xl overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-[1fr_140px_180px_100px_140px] gap-4 border-b border-white/8 px-6 py-3">
            {["Title", "Date", "Participants", "Actions", "Last Updated"].map((h) => (
              <span key={h} className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {h}
              </span>
            ))}
          </div>
          {/* Rows rendered in Phase 2 */}
        </div>
      )}

      {/* Stat summary strip */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Meetings", icon: CalendarDays, value: "0" },
          { label: "Total Participants", icon: Users, value: "0" },
          { label: "Open Action Items", icon: ListChecks, value: "0" },
        ].map(({ label, icon: Icon, value }) => (
          <div key={label} className="glass flex items-center gap-3 rounded-xl p-4">
            <Icon className="h-5 w-5 text-indigo-400" />
            <div>
              <p className="text-lg font-bold text-foreground">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </PageContainer>
  );
}
