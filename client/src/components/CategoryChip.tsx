import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface CategoryChipProps {
  label: string;
  icon?: LucideIcon;
  count?: number;
  isActive?: boolean;
  onClick?: () => void;
}

export default function CategoryChip({
  label,
  icon: Icon,
  count,
  isActive,
  onClick,
}: CategoryChipProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer border",
        isActive
          ? "bg-primary text-primary-foreground border-primary"
          : "bg-card text-foreground border-border hover-elevate"
      )}
      onClick={onClick}
      data-testid={`chip-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      <span>{label}</span>
      {count !== undefined && (
        <span className={cn(
          "text-xs px-1.5 py-0.5 rounded-full",
          isActive ? "bg-white/20" : "bg-muted"
        )}>
          {count}
        </span>
      )}
    </button>
  );
}
