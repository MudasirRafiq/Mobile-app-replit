import { Home, Briefcase, FileText, User } from "lucide-react";
import { cn } from "@/lib/utils";

export type TabId = "home" | "jobs" | "applications" | "profile";

interface BottomTabsProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "jobs", label: "Jobs", icon: Briefcase },
  { id: "applications", label: "Applications", icon: FileText },
  { id: "profile", label: "Profile", icon: User },
];

export default function BottomTabs({ activeTab, onTabChange }: BottomTabsProps) {
  return (
    <div className="h-[60px] border-t border-border bg-white dark:bg-slate-900 flex">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            className={cn(
              "flex-1 flex flex-col items-center justify-center gap-0.5 cursor-pointer border-none bg-transparent transition-colors",
              isActive ? "text-primary" : "text-muted-foreground"
            )}
            onClick={() => onTabChange(tab.id)}
            data-testid={`tab-${tab.id}`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-[11px]">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
