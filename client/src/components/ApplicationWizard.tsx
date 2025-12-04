import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check } from "lucide-react";

interface ApplicationWizardProps {
  jobTitle: string;
  companyName: string;
  totalSteps?: number;
  onComplete?: (data: ApplicationData) => void;
  onCancel?: () => void;
}

interface ApplicationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  experience: string;
  specialization: string;
  coverLetter: string;
}

const initialData: ApplicationData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  experience: "",
  specialization: "",
  coverLetter: "",
};

export default function ApplicationWizard({
  jobTitle,
  companyName,
  totalSteps = 3,
  onComplete,
  onCancel,
}: ApplicationWizardProps) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<ApplicationData>(initialData);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateField = (field: keyof ApplicationData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      setIsSubmitted(true);
      onComplete?.(data);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onCancel?.();
    }
  };

  if (isSubmitted) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 mx-auto mb-4 flex items-center justify-center">
            <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Application Submitted!</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Your application for {jobTitle} at {companyName} has been received.
          </p>
          <Button onClick={onCancel} className="rounded-full">
            Back to Jobs
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h3 className="font-semibold text-base m-0">Apply: {jobTitle}</h3>
          <Badge variant="secondary" className="text-xs">
            Step {step} of {totalSteps}
          </Badge>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <p className="text-sm font-medium mb-2">Personal Information</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground">First Name</Label>
                <Input
                  placeholder="John"
                  value={data.firstName}
                  onChange={(e) => updateField("firstName", e.target.value)}
                  data-testid="input-firstname"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Last Name</Label>
                <Input
                  placeholder="Doe"
                  value={data.lastName}
                  onChange={(e) => updateField("lastName", e.target.value)}
                  data-testid="input-lastname"
                />
              </div>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Email</Label>
              <Input
                type="email"
                placeholder="john@example.com"
                value={data.email}
                onChange={(e) => updateField("email", e.target.value)}
                data-testid="input-email"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Phone</Label>
              <Input
                type="tel"
                placeholder="(555) 123-4567"
                value={data.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                data-testid="input-phone"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <p className="text-sm font-medium mb-2">Professional Details</p>
            <div>
              <Label className="text-xs text-muted-foreground">Years of Experience</Label>
              <Select
                value={data.experience}
                onValueChange={(value) => updateField("experience", value)}
              >
                <SelectTrigger data-testid="select-experience">
                  <SelectValue placeholder="Select experience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-1">0-1 years</SelectItem>
                  <SelectItem value="1-3">1-3 years</SelectItem>
                  <SelectItem value="3-5">3-5 years</SelectItem>
                  <SelectItem value="5-10">5-10 years</SelectItem>
                  <SelectItem value="10+">10+ years</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Specialization</Label>
              <Select
                value={data.specialization}
                onValueChange={(value) => updateField("specialization", value)}
              >
                <SelectTrigger data-testid="select-specialization">
                  <SelectValue placeholder="Select specialization" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nursing">Nursing</SelectItem>
                  <SelectItem value="physician">Physician</SelectItem>
                  <SelectItem value="technician">Medical Technician</SelectItem>
                  <SelectItem value="admin">Healthcare Admin</SelectItem>
                  <SelectItem value="therapist">Physical Therapist</SelectItem>
                  <SelectItem value="pharmacy">Pharmacy</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <p className="text-sm font-medium mb-2">Cover Letter</p>
            <div>
              <Label className="text-xs text-muted-foreground">
                Tell us why you're a great fit
              </Label>
              <Textarea
                placeholder="I am excited to apply for this position because..."
                value={data.coverLetter}
                onChange={(e) => updateField("coverLetter", e.target.value)}
                className="min-h-[120px]"
                data-testid="input-coverletter"
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 mt-6">
          <Button variant="ghost" onClick={handleBack} data-testid="button-back">
            {step === 1 ? "Cancel" : "Back"}
          </Button>
          <Button onClick={handleNext} className="rounded-full" data-testid="button-next">
            {step === totalSteps ? "Submit" : "Next"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
