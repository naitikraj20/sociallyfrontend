import React from "react";

const tabs = ["Best Sellers", "Bottom Wear", "New Arrival", "Top Wear"];

export default function CategoryTabs({ activeTab, setActiveTab }) {
  return (
    <div className="flex justify-center mt-6">
      <div className="flex gap-6 text-sm font-medium text-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative pb-2 transition ${
              activeTab === tab
                ? "text-orange-600 font-semibold"
                : "hover:text-gray-900"
            }`}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute left-0 bottom-0 w-full h-[3px] bg-orange-500 rounded-full"></span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
