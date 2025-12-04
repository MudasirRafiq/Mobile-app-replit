import { Bell, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface TopBarProps {
  title: string;
  initials?: string;
  onMenuClick?: () => void;
  onNotificationClick?: () => void;
  onAvatarClick?: () => void;
}

export default function TopBar({
  title,
  initials = "JD",
  onMenuClick,
  onNotificationClick,
  onAvatarClick,
}: TopBarProps) {
  return (
    <div className="h-12 px-3 flex items-center justify-between bg-primary text-primary-foreground">
      <div className="flex items-center gap-2">
        <Button
          size="icon"
          variant="ghost"
          className="text-primary-foreground"
          onClick={onMenuClick}
          data-testid="button-menu"
        >
          <Menu className="w-5 h-5" />
        </Button>
        <span className="font-semibold" data-testid="text-title">{title}</span>
      </div>
      <div className="flex items-center gap-2">
        <Button
          size="icon"
          variant="ghost"
          className="text-primary-foreground"
          onClick={onNotificationClick}
          data-testid="button-notifications"
        >
          <Bell className="w-5 h-5" />
        </Button>
        <Avatar
          className="w-7 h-7 cursor-pointer"
          onClick={onAvatarClick}
          data-testid="button-avatar"
        >
          <AvatarFallback className="bg-orange-500 text-white text-xs">
            {initials}
          </AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
