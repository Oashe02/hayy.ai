"use client"

import { useState } from "react"
import { Search, Map, Calendar, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"

const tabs = [
  { name: "Start Exploring", icon: Search },
  { name: "Map", icon: Map },
  { name: "Schedule a Viewing", icon: Calendar },
  { name: "Get Property Insights", icon: Lightbulb },
]

export default function FeatureTabs() {
  const [activeTab, setActiveTab] = useState("Map")

  return (
    <div className="w-full flex justify-center px-4">
      <div className="flex flex-col gap-2 md:flex-row md:justify-center md:space-x-2 max-w-4xl w-full">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={cn(
              "flex items-center justify-center whitespace-nowrap gap-2 rounded-xl border px-5 py-3 text-base font-medium transition-colors duration-200",
              activeTab === tab.name
                ? "border-white bg-neutral-700 text-white"
                : "border-neutral-600 bg-neutral-800 text-neutral-400 hover:border-white hover:text-white",
            )}
          >
            <tab.icon className="h-5 w-5" />
            <span>{tab.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
