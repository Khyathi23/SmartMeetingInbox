import { PageContainer } from "@/components/shared/PageContainer";

function SettingsSection({ title, description, children }: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="glass rounded-xl p-6">
      <div className="mb-6 border-b border-white/8 pb-4">
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        {description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}
      </div>
      {children}
    </div>
  );
}

function SettingsRow({ label, description, children }: {
  label: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-6 py-3">
      <div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function PlaceholderInput({ placeholder }: { placeholder: string }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      disabled
      className="h-8 w-48 rounded-lg border border-white/10 bg-white/5 px-3 text-xs text-muted-foreground placeholder:text-muted-foreground/50 disabled:cursor-not-allowed"
    />
  );
}

export function SettingsPage() {
  return (
    <PageContainer
      title="Settings"
      description="Configure your Smart Meeting Inbox preferences"
    >
      <SettingsSection
        title="General"
        description="Basic application settings"
      >
        <div className="divide-y divide-white/6">
          <SettingsRow label="Display Name" description="Your name shown on action items">
            <PlaceholderInput placeholder="Khyathi Meghana" />
          </SettingsRow>
          <SettingsRow label="Email" description="Used for notifications">
            <PlaceholderInput placeholder="you@example.com" />
          </SettingsRow>
          <SettingsRow label="Timezone" description="For due date display">
            <PlaceholderInput placeholder="Asia/Kolkata" />
          </SettingsRow>
        </div>
      </SettingsSection>

      <SettingsSection
        title="AI Provider"
        description="Configure which LLM is used for extraction"
      >
        <div className="divide-y divide-white/6">
          <SettingsRow label="Provider" description="Gemini or OpenAI">
            <span className="rounded-md bg-indigo-600/20 px-2 py-1 text-xs font-medium text-indigo-400">
              Configured in .env
            </span>
          </SettingsRow>
          <SettingsRow label="API Key" description="Set in backend .env file">
            <PlaceholderInput placeholder="••••••••••••" />
          </SettingsRow>
        </div>
      </SettingsSection>

      <SettingsSection
        title="Notifications"
        description="Control when and how you receive alerts (Phase 2)"
      >
        <p className="text-sm text-muted-foreground">
          Notification preferences will be configurable in Phase 2.
        </p>
      </SettingsSection>
    </PageContainer>
  );
}
