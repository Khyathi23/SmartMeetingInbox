import { CalendarDays, CheckSquare, Clock, Zap } from "lucide-react";
import { PageContainer } from "@/components/shared/PageContainer";
import { cn } from "@/utils/cn";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  accent?: string;
}

function StatCard({ label, value, icon, trend, accent = "indigo" }: StatCardProps) {
  const accentMap: Record<string, string> = {
    indigo: "bg-indigo-500/10 text-indigo-400",
    sky: "bg-sky-500/10 text-sky-400",
    amber: "bg-amber-500/10 text-amber-400",
    emerald: "bg-emerald-500/10 text-emerald-400",
  };
  return (
    <div className="glass rounded-xl p-5 flex items-start gap-4 hover:bg-white/[0.04] transition-colors">
      <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", accentMap[accent])}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
        <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
        {trend && <p className="mt-0.5 text-xs text-muted-foreground">{trend}</p>}
      </div>
    </div>
  );
}

interface ActivityItemProps {
  title: string;
  subtitle: string;
  time: string;
  dot?: string;
}

function ActivityItem({ title, subtitle, time, dot = "indigo" }: ActivityItemProps) {
  const dotMap: Record<string, string> = {
    indigo: "bg-indigo-500",
    sky: "bg-sky-500",
    amber: "bg-amber-500",
    emerald: "bg-emerald-500",
  };
  return (
    <div className="flex items-start gap-3 py-3">
      <div className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", dotMap[dot])} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
      <p className="shrink-0 text-xs text-muted-foreground">{time}</p>
    </div>
  );
}

export function DashboardPage() {
  return (
    <PageContainer
      title="Dashboard"
      description="Your meeting intelligence at a glance"
    >
      {/* Stat widgets */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Meetings"
          value="—"
          icon={<CalendarDays className="h-5 w-5" />}
          trend="Connect backend to see data"
          accent="indigo"
        />
        <StatCard
          label="Open Actions"
          value="—"
          icon={<CheckSquare className="h-5 w-5" />}
          trend="Across all meetings"
          accent="sky"
        />
        <StatCard
          label="Due This Week"
          value="—"
          icon={<Clock className="h-5 w-5" />}
          trend="Needs your attention"
          accent="amber"
        />
        <StatCard
          label="Last AI Extraction"
          value="—"
          icon={<Zap className="h-5 w-5" />}
          trend="No extractions yet"
          accent="emerald"
        />
      </div>

      {/* Recent Activity */}
      <div className="glass rounded-xl p-6">
        <h2 className="mb-2 text-sm font-semibold text-foreground">Recent Activity</h2>
        <p className="mb-4 text-xs text-muted-foreground">Latest changes across all your meetings</p>
        <div className="divide-y divide-white/6">
          <ActivityItem
            title="Waiting for data"
            subtitle="Connect the backend and run your first extraction"
            time="now"
            dot="indigo"
          />
        </div>
      </div>
    </PageContainer>
  );
}
