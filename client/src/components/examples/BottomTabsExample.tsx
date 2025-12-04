import { useState } from "react";
import BottomTabs, { TabId } from "../BottomTabs";

export default function BottomTabsExample() {
  const [activeTab, setActiveTab] = useState<TabId>("home");

  return (
    <div className="w-[375px]">
      <BottomTabs activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
