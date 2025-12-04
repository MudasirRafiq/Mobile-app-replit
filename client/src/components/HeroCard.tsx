import { Button } from "@/components/ui/button";

interface HeroCardProps {
  title: string;
  description: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
}

export default function HeroCard({
  title,
  description,
  primaryAction,
  secondaryAction,
}: HeroCardProps) {
  return (
    <div
      className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-2xl p-5 mb-4"
      data-testid="card-hero"
    >
      <h2 className="text-xl font-semibold mt-0 mb-2">{title}</h2>
      <p className="text-sm opacity-90 mt-0 mb-3">{description}</p>
      <div className="flex flex-wrap gap-2">
        {primaryAction && (
          <Button
            variant="secondary"
            className="rounded-full"
            onClick={primaryAction.onClick}
            data-testid="button-hero-primary"
          >
            {primaryAction.label}
          </Button>
        )}
        {secondaryAction && (
          <Button
            variant="outline"
            className="rounded-full border-white/30 text-white bg-white/10"
            onClick={secondaryAction.onClick}
            data-testid="button-hero-secondary"
          >
            {secondaryAction.label}
          </Button>
        )}
      </div>
    </div>
  );
}
