import ApplicationWizard from "../ApplicationWizard";

export default function ApplicationWizardExample() {
  return (
    <div className="w-[340px] p-4">
      <ApplicationWizard
        jobTitle="Registered Nurse"
        companyName="Metro General Hospital"
        onComplete={(data) => console.log("Application submitted:", data)}
        onCancel={() => console.log("Application cancelled")}
      />
    </div>
  );
}
