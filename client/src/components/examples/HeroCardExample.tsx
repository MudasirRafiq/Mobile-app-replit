import HeroCard from "../HeroCard";

export default function HeroCardExample() {
  return (
    <div className="w-[340px] p-4">
      <HeroCard
        title="Find Your Dream Healthcare Job"
        description="Browse 500+ open positions from top hospitals and clinics."
        primaryAction={{
          label: "Browse Jobs",
          onClick: () => console.log("Browse clicked"),
        }}
        secondaryAction={{
          label: "Upload Resume",
          onClick: () => console.log("Upload clicked"),
        }}
      />
    </div>
  );
}
