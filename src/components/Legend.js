import React from "react";

export default function Legend() {
  return (
    <div className="mt-4 p-4 bg-white rounded shadow w-fit">
      <div className="font-semibold mb-2">Legend</div>
      <div className="flex items-center text-sm mb-1">
        <span className="mr-2 w-5 h-5 rounded-full bg-[#d73027] inline-block"></span>Depth: 70+ km
      </div>
      <div className="flex items-center text-sm mb-1">
        <span className="mr-2 w-5 h-5 rounded-full bg-[#fc8d59] inline-block"></span>Depth: 30–70 km
      </div>
      <div className="flex items-center text-sm mb-1">
        <span className="mr-2 w-5 h-5 rounded-full bg-[#fee08b] inline-block"></span>Depth: 10–30 km
      </div>
      <div className="flex items-center text-sm">
        <span className="mr-2 w-5 h-5 rounded-full bg-[#91cf60] inline-block"></span>Depth: 0–10 km
      </div>
      <div className="mt-2 text-xs text-gray-400">Circle size = magnitude</div>
    </div>
  );
}
