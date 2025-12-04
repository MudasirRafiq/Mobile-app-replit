import ProfileSection from "../ProfileSection";

export default function ProfileSectionExample() {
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

  return (
    <div className="w-[340px] p-4">
      <ProfileSection
        user={mockUser}
        onEdit={() => console.log("Edit profile clicked")}
        onSettings={() => console.log("Settings clicked")}
        onLogout={() => console.log("Logout clicked")}
      />
    </div>
  );
}
