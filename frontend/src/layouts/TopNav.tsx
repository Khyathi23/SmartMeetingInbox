import { useLocation } from "react-router-dom";
import { Bell, Search } from "lucide-react";
import { useAppSelector } from "@/store";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/meetings": "Meetings",
  "/inbox": "Inbox",
  "/settings": "Settings",
  "/notifications": "Notifications",
};

function getPageTitle(pathname: string): string {
  if (pathname.startsWith("/meetings/")) return "Meeting Details";
  return pageTitles[pathname] ?? "Smart Meeting Inbox";
}

export function TopNav() {
  const location = useLocation();
  const unreadCount = useAppSelector((s) => s.notifications.unreadCount);
  const title = getPageTitle(location.pathname);

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/8 bg-[hsl(222,47%,5%)] px-6">
      {/* Page title */}
      <div>
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
      </div>

      {/* Right-side actions */}
      <div className="flex items-center gap-2">
        {/* Search (placeholder for Phase 2) */}
        <button
          id="top-nav-search-btn"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
          title="Search (Coming soon)"
        >
          <Search className="h-4 w-4" />
        </button>

        {/* Notifications */}
        <button
          id="top-nav-notifications-btn"
          className="relative flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
          title="Notifications"
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>

        {/* Avatar placeholder */}
        <div
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-xs font-bold text-white shadow-md"
          title="User profile"
        >
          K
        </div>
      </div>
    </header>
  );
}
