import React, { memo } from "react";

const BlueprintGrid = memo(function BlueprintGrid({ darkMode }) {
  if (!darkMode) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* 24x24 fine coordinate grid */}
      <div className="absolute inset-0 bg-grid-fine-dark" />

      {/* Outer column guide frame + reddish-orange + crosshair markers */}
      <div className="relative h-full max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-full border-x border-[#FAF9F5]/[0.05]" />

        {["top-16", "top-1/2", "bottom-24"].map((pos) => (
          <React.Fragment key={pos}>
            <span
              className={`absolute ${pos} left-4 sm:left-6 lg:left-8 -translate-x-1/2 -translate-y-1/2 font-mono text-xs text-[#F04E23] opacity-40 select-none`}
            >
              +
            </span>
            <span
              className={`absolute ${pos} right-4 sm:right-6 lg:right-8 translate-x-1/2 -translate-y-1/2 font-mono text-xs text-[#F04E23] opacity-40 select-none`}
            >
              +
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
});

export default BlueprintGrid;
