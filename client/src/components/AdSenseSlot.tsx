import { useEffect, useRef } from "react";

interface AdSenseSlotProps {
  slot: "header" | "sidebar" | "results" | "footer";
  className?: string;
}

export default function AdSenseSlot({ slot, className = "" }: AdSenseSlotProps) {
  const adRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // In a real implementation, this would load AdSense ads
    // For now, we'll show a placeholder
    console.log(`AdSense slot "${slot}" would be loaded here`);
  }, [slot]);

  // AdSense slot configurations
  const slotConfigs = {
    header: { width: "728px", height: "90px", label: "Header Banner (728x90)" },
    sidebar: { width: "300px", height: "600px", label: "Sidebar (300x600)" },
    results: { width: "336px", height: "280px", label: "Results Area (336x280)" },
    footer: { width: "970px", height: "90px", label: "Footer Banner (970x90)" },
  };

  const config = slotConfigs[slot];

  return (
    <div
      ref={adRef}
      className={`bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg flex items-center justify-center ${className}`}
      style={{ width: config.width, height: config.height, maxWidth: "100%" }}
    >
      <div className="text-center text-xs text-gray-500 dark:text-gray-400 p-4">
        <div className="font-medium">Advertisement Space</div>
        <div>{config.label}</div>
      </div>
    </div>
  );
}
