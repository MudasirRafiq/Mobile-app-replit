import { useState } from "react";
import CategoryChip from "../CategoryChip";
import { Heart, Stethoscope, Pill, Activity, Brain } from "lucide-react";

export default function CategoryChipExample() {
  const [activeCategory, setActiveCategory] = useState("nursing");

  // todo: remove mock functionality
  const categories = [
    { id: "nursing", label: "Nursing", icon: Heart, count: 245 },
    { id: "physician", label: "Physician", icon: Stethoscope, count: 89 },
    { id: "pharmacy", label: "Pharmacy", icon: Pill, count: 56 },
    { id: "therapy", label: "Therapy", icon: Activity, count: 34 },
    { id: "mental", label: "Mental Health", icon: Brain, count: 28 },
  ];

  return (
    <div className="w-[340px] p-4 flex flex-wrap gap-2">
      {categories.map((cat) => (
        <CategoryChip
          key={cat.id}
          label={cat.label}
          icon={cat.icon}
          count={cat.count}
          isActive={activeCategory === cat.id}
          onClick={() => setActiveCategory(cat.id)}
        />
      ))}
    </div>
  );
}
