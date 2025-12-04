import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: LucideIcon;
  trend?: "up" | "down" | "neutral";
  onClick?: () => void;
  className?: string;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  onClick,
  className,
}: StatCardProps) {
  return (
    <Card
      className={cn(
        "cursor-pointer hover-elevate active-elevate-2",
        className
      )}
      onClick={onClick}
      data-testid={`card-stat-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-2 mb-2">
          {Icon && (
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon className="w-4 h-4 text-primary" />
            </div>
          )}
          {trend && (
            <span
              className={cn(
                "text-xs font-medium",
                trend === "up" && "text-green-600 dark:text-green-400",
                trend === "down" && "text-red-600 dark:text-red-400"
              )}
            >
              {trend === "up" ? "+" : trend === "down" ? "-" : ""}
            </span>
          )}
        </div>
        <p className="text-2xl font-bold m-0">{value}</p>
        <p className="text-xs text-muted-foreground m-0 mt-1">{title}</p>
      </CardContent>
    </Card>
  );
}
