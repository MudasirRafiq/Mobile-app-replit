import { cn } from "@/lib/utils";

interface PhoneShellProps {
  children: React.ReactNode;
  className?: string;
}

export default function PhoneShell({ children, className }: PhoneShellProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-800 p-4">
      <div
        className={cn(
          "w-[375px] h-[812px] bg-slate-100 dark:bg-slate-900 rounded-[32px] shadow-2xl overflow-hidden flex flex-col",
          className
        )}
      >
        <div className="h-5 text-[11px] px-3 flex items-center justify-end text-slate-900 dark:text-slate-100 bg-gradient-to-r from-blue-50 to-slate-50 dark:from-slate-800 dark:to-slate-900">
          <span>9:41</span>
        </div>
        {children}
      </div>
    </div>
  );
}
