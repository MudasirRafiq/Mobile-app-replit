import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onFilterClick?: () => void;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search jobs...",
  onFilterClick,
}: SearchBarProps) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-9"
          data-testid="input-search"
        />
      </div>
      <Button size="icon" variant="outline" onClick={onFilterClick} data-testid="button-filter">
        <SlidersHorizontal className="w-4 h-4" />
      </Button>
    </div>
  );
}
