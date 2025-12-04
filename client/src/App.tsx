import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";

import PhoneShell from "@/components/PhoneShell";
import TopBar from "@/components/TopBar";
import BottomTabs, { TabId } from "@/components/BottomTabs";
import SplashScreen from "@/components/SplashScreen";
import HeroCard from "@/components/HeroCard";
import JobCard, { Job } from "@/components/JobCard";
import StatCard from "@/components/StatCard";
import SearchBar from "@/components/SearchBar";
import CategoryChip from "@/components/CategoryChip";
import ApplicationCard, { Application } from "@/components/ApplicationCard";
import ProfileSection from "@/components/ProfileSection";
import ApplicationWizard from "@/components/ApplicationWizard";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Briefcase, FileText, Building2, TrendingUp, Heart, Stethoscope, Pill, Activity, Brain, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

// todo: remove mock functionality
const mockJobs: Job[] = [
  {
    id: "1",
    title: "Registered Nurse - ICU",
    company: "Metro General Hospital",
    location: "New York, NY",
    type: "Full-time",
    salary: "$75k - $95k",
    postedAt: "2 days ago",
    isUrgent: true,
  },
  {
    id: "2",
    title: "Medical Technician",
    company: "City Health Clinic",
    location: "Brooklyn, NY",
    type: "Full-time",
    salary: "$55k - $70k",
    postedAt: "3 days ago",
  },
  {
    id: "3",
    title: "Physical Therapist",
    company: "Wellness Recovery Center",
    location: "Manhattan, NY",
    type: "Part-time",
    salary: "$45/hr",
    postedAt: "1 week ago",
  },
  {
    id: "4",
    title: "Nurse Practitioner",
    company: "Family Care Medical",
    location: "Queens, NY",
    type: "Full-time",
    salary: "$95k - $120k",
    postedAt: "5 days ago",
    isUrgent: true,
  },
];

// todo: remove mock functionality
const mockApplications: Application[] = [
  {
    id: "1",
    jobTitle: "Registered Nurse - ER",
    company: "Metro General Hospital",
    appliedAt: "2 days ago",
    status: "interview",
  },
  {
    id: "2",
    jobTitle: "Medical Technician",
    company: "City Health Clinic",
    appliedAt: "1 week ago",
    status: "reviewing",
  },
  {
    id: "3",
    jobTitle: "Physical Therapist",
    company: "Wellness Center",
    appliedAt: "2 weeks ago",
    status: "pending",
  },
  {
    id: "4",
    jobTitle: "Pharmacy Technician",
    company: "MedPharm Plus",
    appliedAt: "3 weeks ago",
    status: "offered",
  },
];

// todo: remove mock functionality
const mockUser = {
  name: "Jane Doe",
  initials: "JD",
  email: "jane.doe@email.com",
  phone: "(555) 123-4567",
  location: "New York, NY",
  title: "Registered Nurse",
  experience: "5+ years",
  skills: ["Critical Care", "Pediatrics", "BLS Certified", "ACLS Certified", "IV Therapy"],
};

// todo: remove mock functionality
const categories = [
  { id: "all", label: "All", count: 542 },
  { id: "nursing", label: "Nursing", icon: Heart, count: 245 },
  { id: "physician", label: "Physician", icon: Stethoscope, count: 89 },
  { id: "pharmacy", label: "Pharmacy", icon: Pill, count: 56 },
  { id: "therapy", label: "Therapy", icon: Activity, count: 34 },
  { id: "mental", label: "Mental Health", icon: Brain, count: 28 },
];

type Screen = "splash" | "main" | "apply";

function MedHireApp() {
  const { toast } = useToast();
  const [screen, setScreen] = useState<Screen>("splash");
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [searchValue, setSearchValue] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const handleGetStarted = () => {
    setScreen("main");
  };

  const handleApply = (jobId: string) => {
    const job = mockJobs.find((j) => j.id === jobId);
    if (job) {
      setSelectedJob(job);
      setScreen("apply");
    }
  };

  const handleApplicationComplete = () => {
    toast({
      title: "Application Submitted!",
      description: `Your application for ${selectedJob?.title} has been sent.`,
    });
    setSelectedJob(null);
    setScreen("main");
    setActiveTab("applications");
  };

  const handleViewJobDetails = (jobId: string) => {
    toast({
      title: "Job Details",
      description: "Full job details would open here.",
    });
  };

  const filteredJobs = mockJobs.filter((job) => {
    const matchesSearch =
      searchValue === "" ||
      job.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      job.company.toLowerCase().includes(searchValue.toLowerCase());
    return matchesSearch;
  });

  // Splash Screen
  if (screen === "splash") {
    return (
      <PhoneShell>
        <SplashScreen
          onGetStarted={handleGetStarted}
          onSignIn={handleGetStarted}
        />
      </PhoneShell>
    );
  }

  // Application Wizard Screen
  if (screen === "apply" && selectedJob) {
    return (
      <PhoneShell>
        <div className="h-12 px-3 flex items-center gap-2 bg-primary text-primary-foreground">
          <Button
            size="icon"
            variant="ghost"
            className="text-primary-foreground"
            onClick={() => {
              setSelectedJob(null);
              setScreen("main");
            }}
            data-testid="button-back-apply"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <span className="font-semibold">Apply for Position</span>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-3">
            <ApplicationWizard
              jobTitle={selectedJob.title}
              companyName={selectedJob.company}
              onComplete={handleApplicationComplete}
              onCancel={() => {
                setSelectedJob(null);
                setScreen("main");
              }}
            />
          </div>
        </ScrollArea>
      </PhoneShell>
    );
  }

  // Main App Screen
  return (
    <PhoneShell>
      <TopBar
        title="MedHire"
        initials={mockUser.initials}
        onMenuClick={() => toast({ title: "Menu", description: "Navigation menu would open here." })}
        onNotificationClick={() => toast({ title: "Notifications", description: "You have 3 new notifications." })}
        onAvatarClick={() => setActiveTab("profile")}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <ScrollArea className="flex-1">
          <div className="p-3">
            {/* Home Tab */}
            {activeTab === "home" && (
              <>
                <HeroCard
                  title="Find Your Dream Healthcare Job"
                  description="Browse 500+ open positions from top hospitals and clinics in your area."
                  primaryAction={{
                    label: "Browse Jobs",
                    onClick: () => setActiveTab("jobs"),
                  }}
                  secondaryAction={{
                    label: "My Applications",
                    onClick: () => setActiveTab("applications"),
                  }}
                />

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <StatCard
                    title="Open Jobs"
                    value={542}
                    icon={Briefcase}
                    trend="up"
                    onClick={() => setActiveTab("jobs")}
                  />
                  <StatCard
                    title="Applications"
                    value={4}
                    icon={FileText}
                    onClick={() => setActiveTab("applications")}
                  />
                  <StatCard
                    title="Companies"
                    value={89}
                    icon={Building2}
                    onClick={() => toast({ title: "Companies", description: "Company listings coming soon!" })}
                  />
                  <StatCard
                    title="Interviews"
                    value={1}
                    icon={TrendingUp}
                    trend="up"
                    onClick={() => setActiveTab("applications")}
                  />
                </div>

                <h3 className="font-semibold mb-3">Recent Job Postings</h3>
                {mockJobs.slice(0, 2).map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onApply={handleApply}
                    onViewDetails={handleViewJobDetails}
                  />
                ))}
              </>
            )}

            {/* Jobs Tab */}
            {activeTab === "jobs" && (
              <>
                <SearchBar
                  value={searchValue}
                  onChange={setSearchValue}
                  placeholder="Search jobs, companies..."
                  onFilterClick={() => toast({ title: "Filters", description: "Filter options would open here." })}
                />

                <div className="flex gap-2 overflow-x-auto pb-3 mb-3 -mx-3 px-3">
                  {categories.map((cat) => (
                    <CategoryChip
                      key={cat.id}
                      label={cat.label}
                      icon={cat.icon}
                      count={cat.count}
                      isActive={activeCategory === cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                    />
                  ))}
                </div>

                <h3 className="font-semibold mb-3">
                  {filteredJobs.length} Jobs Found
                </h3>
                {filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onApply={handleApply}
                    onViewDetails={handleViewJobDetails}
                  />
                ))}
              </>
            )}

            {/* Applications Tab */}
            {activeTab === "applications" && (
              <>
                <h3 className="font-semibold mb-3">Your Applications</h3>
                {mockApplications.map((app) => (
                  <ApplicationCard
                    key={app.id}
                    application={app}
                    onView={(id) =>
                      toast({
                        title: "Application Details",
                        description: `Viewing details for application ${id}`,
                      })
                    }
                  />
                ))}
              </>
            )}

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <ProfileSection
                user={mockUser}
                onEdit={() => toast({ title: "Edit Profile", description: "Profile editor would open here." })}
                onSettings={() => toast({ title: "Settings", description: "Settings page would open here." })}
                onLogout={() => {
                  toast({ title: "Logged Out", description: "You have been logged out." });
                  setScreen("splash");
                }}
              />
            )}
          </div>
        </ScrollArea>
      </div>

      <BottomTabs activeTab={activeTab} onTabChange={setActiveTab} />
    </PhoneShell>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <MedHireApp />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
