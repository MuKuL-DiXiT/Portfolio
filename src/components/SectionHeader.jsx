import React, { memo } from "react";

const SectionHeader = memo(function SectionHeader({ title, label, id }) {
  return (
    <div className="w-full flex flex-col gap-2 mb-8">
      {label && (
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
          {label}
        </span>
      )}
      <h2
        id={id}
        className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)]"
      >
        {title}
      </h2>
    </div>
  );
});

export default SectionHeader;
