import ApplicationCard from "../ApplicationCard";

export default function ApplicationCardExample() {
  // todo: remove mock functionality
  const mockApplications = [
    {
      id: "1",
      jobTitle: "Registered Nurse",
      company: "Metro General Hospital",
      appliedAt: "2 days ago",
      status: "interview" as const,
    },
    {
      id: "2",
      jobTitle: "Medical Technician",
      company: "City Health Clinic",
      appliedAt: "1 week ago",
      status: "reviewing" as const,
    },
    {
      id: "3",
      jobTitle: "Physical Therapist",
      company: "Wellness Center",
      appliedAt: "2 weeks ago",
      status: "pending" as const,
    },
  ];

  return (
    <div className="w-[340px] p-4 space-y-3">
      {mockApplications.map((app) => (
        <ApplicationCard
          key={app.id}
          application={app}
          onView={(id) => console.log("View application:", id)}
        />
      ))}
    </div>
  );
}
