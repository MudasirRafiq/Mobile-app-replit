import StatCard from "../StatCard";
import { Briefcase, FileText, Building2, TrendingUp } from "lucide-react";

export default function StatCardExample() {
  return (
    <div className="w-[340px] p-4 grid grid-cols-2 gap-3">
      <StatCard
        title="Open Jobs"
        value={542}
        icon={Briefcase}
        trend="up"
        onClick={() => console.log("Open Jobs clicked")}
      />
      <StatCard
        title="Applications"
        value={12}
        icon={FileText}
        onClick={() => console.log("Applications clicked")}
      />
      <StatCard
        title="Companies"
        value={89}
        icon={Building2}
        onClick={() => console.log("Companies clicked")}
      />
      <StatCard
        title="Interviews"
        value={3}
        icon={TrendingUp}
        trend="up"
        onClick={() => console.log("Interviews clicked")}
      />
    </div>
  );
}
