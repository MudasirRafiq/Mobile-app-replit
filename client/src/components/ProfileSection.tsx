import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, Briefcase, GraduationCap, Edit2, LogOut, Settings, ChevronRight } from "lucide-react";

interface ProfileSectionProps {
  user: {
    name: string;
    initials: string;
    email: string;
    phone: string;
    location: string;
    title: string;
    experience: string;
    skills: string[];
  };
  onEdit?: () => void;
  onSettings?: () => void;
  onLogout?: () => void;
}

export default function ProfileSection({
  user,
  onEdit,
  onSettings,
  onLogout,
}: ProfileSectionProps) {
  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="w-16 h-16">
              <AvatarFallback className="bg-orange-500 text-white text-xl font-semibold">
                {user.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-lg font-semibold m-0">{user.name}</h2>
              <p className="text-sm text-muted-foreground m-0">{user.title}</p>
            </div>
            <Button size="icon" variant="ghost" onClick={onEdit} data-testid="button-edit-profile">
              <Edit2 className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="w-4 h-4" />
              <span>{user.email}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="w-4 h-4" />
              <span>{user.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{user.location}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Briefcase className="w-4 h-4" />
              <span>{user.experience} experience</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <GraduationCap className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium text-sm">Skills & Certifications</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {user.skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <button
            className="w-full flex items-center justify-between gap-2 p-4 border-b border-border bg-transparent cursor-pointer hover-elevate"
            onClick={onSettings}
            data-testid="button-settings"
          >
            <div className="flex items-center gap-3">
              <Settings className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">Settings</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
          <button
            className="w-full flex items-center justify-between gap-2 p-4 bg-transparent cursor-pointer hover-elevate"
            onClick={onLogout}
            data-testid="button-logout"
          >
            <div className="flex items-center gap-3">
              <LogOut className="w-4 h-4 text-destructive" />
              <span className="text-sm text-destructive">Log Out</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </CardContent>
      </Card>
    </div>
  );
}
