import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, Calendar, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Application {
  id: string;
  jobTitle: string;
  company: string;
  appliedAt: string;
  status: "pending" | "reviewing" | "interview" | "offered" | "rejected";
}

interface ApplicationCardProps {
  application: Application;
  onView?: (id: string) => void;
}

const statusConfig = {
  pending: { label: "Pending", variant: "secondary" as const },
  reviewing: { label: "Under Review", variant: "default" as const },
  interview: { label: "Interview", variant: "default" as const },
  offered: { label: "Offered", variant: "default" as const },
  rejected: { label: "Not Selected", variant: "destructive" as const },
};

export default function ApplicationCard({ application, onView }: ApplicationCardProps) {
  const status = statusConfig[application.status];

  return (
    <Card
      className="mb-3 cursor-pointer hover-elevate"
      onClick={() => onView?.(application.id)}
      data-testid={`card-application-${application.id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h3 className="font-semibold text-base m-0">{application.jobTitle}</h3>
              <Badge
                variant={status.variant}
                className={cn(
                  "text-xs",
                  application.status === "interview" && "bg-amber-500/20 text-amber-700 dark:text-amber-400",
                  application.status === "offered" && "bg-green-500/20 text-green-700 dark:text-green-400"
                )}
              >
                {status.label}
              </Badge>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <Building2 className="w-3.5 h-3.5" />
              <span>{application.company}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground text-xs mt-2">
              <Calendar className="w-3 h-3" />
              <span>Applied {application.appliedAt}</span>
            </div>
          </div>
          <Button size="icon" variant="ghost">
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
