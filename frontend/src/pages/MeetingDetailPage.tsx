import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  Zap,
  CalendarDays,
  Users,
  FileText,
  CheckSquare,
  Lightbulb,
  AlertTriangle,
  History,
} from "lucide-react";
import { PageContainer } from "@/components/shared/PageContainer";
import { cn } from "@/utils/cn";
import { useState } from "react";

type TabId = "overview" | "actions" | "decisions" | "risks" | "history";

const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Overview", icon: FileText },
  { id: "actions", label: "Actions", icon: CheckSquare },
  { id: "decisions", label: "Decisions", icon: Lightbulb },
  { id: "risks", label: "Risks", icon: AlertTriangle },
  { id: "history", label: "History", icon: History },
];

function OverviewTab() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      {/* Transcript */}
      <div className="glass rounded-xl p-6">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Transcript / Notes</h3>
        <div className="min-h-[300px] rounded-lg border border-white/8 bg-black/20 p-4">
          <p className="text-sm text-muted-foreground italic">
            Transcript content will appear here. Phase 2 will add editing and search functionality.
          </p>
        </div>
      </div>

      {/* AI Summary */}
      <div className="space-y-4">
        <div className="glass rounded-xl p-5">
          <div className="mb-4 flex items-center gap-2">
            <Zap className="h-4 w-4 text-indigo-400" />
            <h3 className="text-sm font-semibold text-foreground">AI Summary</h3>
          </div>
          <div className="space-y-3">
            {[
              { label: "Last Extraction", value: "Never" },
              { label: "Run Number", value: "—" },
              { label: "Items Added", value: "—" },
              { label: "Items Updated", value: "—" },
              { label: "Items Ignored", value: "—" },
              { label: "Actions", value: "—" },
              { label: "Decisions", value: "—" },
              { label: "Risks", value: "—" },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{label}</span>
                <span className="text-xs font-medium text-foreground">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionsTab() {
  return (
    <div className="glass rounded-xl p-6">
      <h3 className="mb-4 text-sm font-semibold text-foreground">Action Items</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/8">
              {["Task", "Owner", "Due Date", "Status", "Confidence"].map((h) => (
                <th
                  key={h}
                  className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground"
                >
                  {h}
                </th>
              ))}
              <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={6} className="py-12 text-center text-sm text-muted-foreground">
                No action items yet. Run an AI extraction to populate this table.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DecisionsTab() {
  return (
    <div className="glass rounded-xl p-6">
      <h3 className="mb-4 text-sm font-semibold text-foreground">Decisions</h3>
      <p className="text-sm text-muted-foreground">
        Extracted decisions will appear here as cards after running AI extraction.
      </p>
    </div>
  );
}

function RisksTab() {
  return (
    <div className="glass rounded-xl p-6">
      <h3 className="mb-4 text-sm font-semibold text-foreground">Risks & Blockers</h3>
      <p className="text-sm text-muted-foreground">
        Extracted risks and blockers will appear here after running AI extraction.
      </p>
    </div>
  );
}

function HistoryTab() {
  return (
    <div className="glass rounded-xl p-6">
      <h3 className="mb-4 text-sm font-semibold text-foreground">History</h3>
      <p className="text-sm text-muted-foreground">
        Extraction runs and manual edit events will be displayed in a timeline here.
      </p>
    </div>
  );
}

const tabContent: Record<TabId, React.ReactNode> = {
  overview: <OverviewTab />,
  actions: <ActionsTab />,
  decisions: <DecisionsTab />,
  risks: <RisksTab />,
  history: <HistoryTab />,
};

export function MeetingDetailPage() {
  const { meetingId } = useParams<{ meetingId: string }>();
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <PageContainer>
      {/* Back link */}
      <Link
        to="/meetings"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Meetings
      </Link>

      {/* Header */}
      <div className="glass rounded-xl p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-xl font-bold text-foreground truncate">
              Meeting — {meetingId ?? "Loading..."}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                Date will appear here
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" />
                Participants will appear here
              </span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              id="edit-transcript-btn"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-white/10"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit Transcript
            </button>
            <button
              id="run-extraction-btn"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow-lg shadow-indigo-900/30 transition-all hover:bg-indigo-500 active:scale-95"
            >
              <Zap className="h-3.5 w-3.5" />
              Re-run AI Extraction
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-white/8">
        <nav className="flex gap-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              id={`tab-${id}`}
              onClick={() => setActiveTab(id)}
              className={cn(
                "flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-all",
                activeTab === id
                  ? "border-indigo-500 text-indigo-400"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab content */}
      <div className="animate-fade-in">{tabContent[activeTab]}</div>
    </PageContainer>
  );
}
