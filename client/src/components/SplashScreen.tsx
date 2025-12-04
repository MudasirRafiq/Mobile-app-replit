import { Heart, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SplashScreenProps {
  onGetStarted?: () => void;
  onSignIn?: () => void;
}

export default function SplashScreen({ onGetStarted, onSignIn }: SplashScreenProps) {
  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-primary to-primary/80">
      <div className="flex-1 flex flex-col items-center justify-center gap-6 text-primary-foreground px-8">
        <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-4">
          <Stethoscope className="w-10 h-10" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-extrabold mb-2">MedHire</h1>
          <p className="text-base opacity-90">Healthcare Careers,</p>
          <p className="text-base opacity-90">Made Simple</p>
        </div>
        <div className="flex items-center gap-1 text-sm opacity-80 mt-4">
          <span>Built with</span>
          <Heart className="w-4 h-4 fill-current" />
          <span>for healthcare</span>
        </div>
      </div>
      <div className="p-6 pb-10 flex flex-col gap-3">
        <Button
          variant="secondary"
          className="w-full rounded-full h-12 font-semibold"
          onClick={onGetStarted}
          data-testid="button-get-started"
        >
          Get Started
        </Button>
        <Button
          variant="outline"
          className="w-full rounded-full h-12 border-white/30 text-white bg-white/10"
          onClick={onSignIn}
          data-testid="button-sign-in"
        >
          Sign In
        </Button>
      </div>
    </div>
  );
}
