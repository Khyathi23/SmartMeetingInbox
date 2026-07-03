import { cn } from "@/utils/cn";
import type { ActionItemStatus, RiskSeverity } from "@/types";

interface StatusBadgeProps {
  status: ActionItemStatus;
  className?: string;
}

const statusConfig: Record<ActionItemStatus, { label: string; classes: string }> = {
  OPEN: {
    label: "Open",
    classes: "bg-sky-500/10 text-sky-400 border border-sky-500/20",
  },
  IN_PROGRESS: {
    label: "In Progress",
    classes: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  },
  DONE: {
    label: "Done",
    classes: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        config.classes,
        className
      )}
    >
      {config.label}
    </span>
  );
}

interface SeverityBadgeProps {
  severity: RiskSeverity;
  className?: string;
}

const severityConfig: Record<RiskSeverity, { label: string; classes: string }> = {
  LOW: { label: "Low", classes: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" },
  MEDIUM: { label: "Medium", classes: "bg-amber-500/10 text-amber-400 border border-amber-500/20" },
  HIGH: { label: "High", classes: "bg-orange-500/10 text-orange-400 border border-orange-500/20" },
  CRITICAL: { label: "Critical", classes: "bg-red-500/10 text-red-400 border border-red-500/20" },
};

export function SeverityBadge({ severity, className }: SeverityBadgeProps) {
  const config = severityConfig[severity];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        config.classes,
        className
      )}
    >
      {config.label}
    </span>
  );
}
