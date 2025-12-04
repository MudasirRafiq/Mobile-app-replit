import { useState } from "react";
import { queryClient, apiRequest } from "./lib/queryClient";
import { QueryClientProvider, useQuery, useMutation } from "@tanstack/react-query";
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
import { Skeleton } from "@/components/ui/skeleton";
import { Briefcase, FileText, Building2, TrendingUp, Heart, Stethoscope, Pill, Activity, Brain, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Job as JobType, Application as ApplicationType } from "@shared/schema";

const categories = [
  { id: "all", label: "All" },
  { id: "nursing", label: "Nursing", icon: Heart },
  { id: "physician", label: "Physician", icon: Stethoscope },
  { id: "pharmacy", label: "Pharmacy", icon: Pill },
  { id: "therapy", label: "Therapy", icon: Activity },
  { id: "mental", label: "Mental Health", icon: Brain },
];

type Screen = "splash" | "main" | "apply";

interface EnrichedApplication extends ApplicationType {
  jobTitle: string;
  company: string;
}

interface Stats {
  openJobs: number;
  applications: number;
  companies: number;
  interviews: number;
}

interface UserProfile {
  id: string;
  name: string;
  initials: string;
  email: string;
  phone: string | null;
  location: string | null;
  title: string | null;
  experience: string | null;
  skills: string[] | null;
}

function formatTimeAgo(date: Date | string | null): string {
  if (!date) return "Recently";
  const now = new Date();
  const posted = new Date(date);
  const diffMs = now.getTime() - posted.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 14) return "1 week ago";
  return `${Math.floor(diffDays / 7)} weeks ago`;
}

function MedHireApp() {
  const { toast } = useToast();
  const [screen, setScreen] = useState<Screen>("splash");
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [searchValue, setSearchValue] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedJob, setSelectedJob] = useState<JobType | null>(null);

  // Fetch user profile
  const { data: user, isLoading: userLoading } = useQuery<UserProfile>({
    queryKey: ["/api/user"],
    enabled: screen !== "splash",
  });

  // Fetch jobs
  const { data: jobs = [], isLoading: jobsLoading } = useQuery<JobType[]>({
    queryKey: ["/api/jobs"],
    enabled: screen !== "splash",
  });

  // Fetch applications
  const { data: applications = [], isLoading: applicationsLoading } = useQuery<EnrichedApplication[]>({
    queryKey: ["/api/applications"],
    enabled: screen !== "splash",
  });

  // Fetch stats
  const { data: stats } = useQuery<Stats>({
    queryKey: ["/api/stats"],
    enabled: screen !== "splash",
  });

  // Create application mutation
  const createApplicationMutation = useMutation({
    mutationFn: async (data: {
      jobId: string;
      firstName: string;
      lastName: string;
      email: string;
      phone?: string;
      experience?: string;
      specialization?: string;
      coverLetter?: string;
    }) => {
      const response = await apiRequest("POST", "/api/applications", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/applications"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Application Submitted!",
        description: `Your application for ${selectedJob?.title} has been sent.`,
      });
      setSelectedJob(null);
      setScreen("main");
      setActiveTab("applications");
    },
    onError: (error: Error) => {
      toast({
        title: "Application Failed",
        description: error.message || "Could not submit application. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleGetStarted = () => {
    setScreen("main");
  };

  const handleApply = (jobId: string) => {
    const job = jobs.find((j) => j.id === jobId);
    if (job) {
      setSelectedJob(job);
      setScreen("apply");
    }
  };

  const handleApplicationComplete = (data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    experience: string;
    specialization: string;
    coverLetter: string;
  }) => {
    if (!selectedJob) return;
    createApplicationMutation.mutate({
      jobId: selectedJob.id,
      ...data,
    });
  };

  const handleViewJobDetails = (jobId: string) => {
    const job = jobs.find((j) => j.id === jobId);
    if (job) {
      toast({
        title: job.title,
        description: job.description || `${job.type} position at ${job.company}`,
      });
    }
  };

  // Convert API jobs to component format
  const formattedJobs: Job[] = jobs.map((job) => ({
    id: job.id,
    title: job.title,
    company: job.company,
    location: job.location,
    type: job.type,
    salary: job.salary,
    postedAt: formatTimeAgo(job.postedAt),
    isUrgent: job.isUrgent ?? false,
  }));

  // Convert API applications to component format
  const formattedApplications: Application[] = applications.map((app) => ({
    id: app.id,
    jobTitle: app.jobTitle,
    company: app.company,
    appliedAt: formatTimeAgo(app.appliedAt),
    status: app.status as "pending" | "reviewing" | "interview" | "offered" | "rejected",
  }));

  const filteredJobs = formattedJobs.filter((job) => {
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

  // Loading skeleton
  const LoadingSkeleton = () => (
    <div className="space-y-4">
      <Skeleton className="h-32 w-full rounded-2xl" />
      <div className="grid grid-cols-2 gap-3">
        <Skeleton className="h-24 w-full rounded-lg" />
        <Skeleton className="h-24 w-full rounded-lg" />
      </div>
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-32 w-full rounded-lg" />
      <Skeleton className="h-32 w-full rounded-lg" />
    </div>
  );

  // Main App Screen
  return (
    <PhoneShell>
      <TopBar
        title="MedHire"
        initials={user?.initials || "??"}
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
                {jobsLoading ? (
                  <LoadingSkeleton />
                ) : (
                  <>
                    <HeroCard
                      title="Find Your Dream Healthcare Job"
                      description={`Browse ${stats?.openJobs || jobs.length}+ open positions from top hospitals and clinics in your area.`}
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
                        value={stats?.openJobs || jobs.length}
                        icon={Briefcase}
                        trend="up"
                        onClick={() => setActiveTab("jobs")}
                      />
                      <StatCard
                        title="Applications"
                        value={stats?.applications || applications.length}
                        icon={FileText}
                        onClick={() => setActiveTab("applications")}
                      />
                      <StatCard
                        title="Companies"
                        value={stats?.companies || 0}
                        icon={Building2}
                        onClick={() => toast({ title: "Companies", description: "Company listings coming soon!" })}
                      />
                      <StatCard
                        title="Interviews"
                        value={stats?.interviews || 0}
                        icon={TrendingUp}
                        trend="up"
                        onClick={() => setActiveTab("applications")}
                      />
                    </div>

                    <h3 className="font-semibold mb-3">Recent Job Postings</h3>
                    {formattedJobs.slice(0, 2).map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        onApply={handleApply}
                        onViewDetails={handleViewJobDetails}
                      />
                    ))}
                  </>
                )}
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
                      isActive={activeCategory === cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                    />
                  ))}
                </div>

                {jobsLoading ? (
                  <div className="space-y-3">
                    <Skeleton className="h-32 w-full rounded-lg" />
                    <Skeleton className="h-32 w-full rounded-lg" />
                    <Skeleton className="h-32 w-full rounded-lg" />
                  </div>
                ) : (
                  <>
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
              </>
            )}

            {/* Applications Tab */}
            {activeTab === "applications" && (
              <>
                <h3 className="font-semibold mb-3">Your Applications</h3>
                {applicationsLoading ? (
                  <div className="space-y-3">
                    <Skeleton className="h-24 w-full rounded-lg" />
                    <Skeleton className="h-24 w-full rounded-lg" />
                    <Skeleton className="h-24 w-full rounded-lg" />
                  </div>
                ) : formattedApplications.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No applications yet</p>
                    <Button
                      variant="ghost"
                      onClick={() => setActiveTab("jobs")}
                      className="mt-2 text-primary"
                    >
                      Browse Jobs
                    </Button>
                  </div>
                ) : (
                  formattedApplications.map((app) => (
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
                  ))
                )}
              </>
            )}

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <>
                {userLoading ? (
                  <div className="space-y-4">
                    <Skeleton className="h-40 w-full rounded-lg" />
                    <Skeleton className="h-24 w-full rounded-lg" />
                    <Skeleton className="h-24 w-full rounded-lg" />
                  </div>
                ) : user ? (
                  <ProfileSection
                    user={{
                      name: user.name,
                      initials: user.initials,
                      email: user.email,
                      phone: user.phone || "",
                      location: user.location || "",
                      title: user.title || "",
                      experience: user.experience || "",
                      skills: user.skills || [],
                    }}
                    onEdit={() => toast({ title: "Edit Profile", description: "Profile editor would open here." })}
                    onSettings={() => toast({ title: "Settings", description: "Settings page would open here." })}
                    onLogout={() => {
                      toast({ title: "Logged Out", description: "You have been logged out." });
                      setScreen("splash");
                    }}
                  />
                ) : null}
              </>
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
