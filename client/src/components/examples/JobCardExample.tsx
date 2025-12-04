import JobCard from "../JobCard";

export default function JobCardExample() {
  // todo: remove mock functionality
  const mockJob = {
    id: "1",
    title: "Registered Nurse",
    company: "Metro General Hospital",
    location: "New York, NY",
    type: "Full-time",
    salary: "$75k - $95k",
    postedAt: "2 days ago",
    isUrgent: true,
  };

  return (
    <div className="w-[340px] p-4">
      <JobCard
        job={mockJob}
        onApply={(id) => console.log("Apply clicked for job:", id)}
        onViewDetails={(id) => console.log("View details for job:", id)}
      />
    </div>
  );
}
