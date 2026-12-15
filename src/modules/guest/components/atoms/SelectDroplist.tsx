"use client";

import React from "react";
import { ChevronDown } from "lucide-react";

export default function SelectDroplist({
  icon,
  text,
  options,
  type,
  currentValue,
  callback,
}: {
  icon: React.ReactNode;
  type: "property" | "budget";
  text: string;
  options: string[];
  currentValue: string;
  callback: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}) {
  const selectId = `hero-${type}-type`;

  return (
    <div
      className={`${
        type === "property" ? "md:col-span-3" : "md:col-span-2"
      } relative flex items-center`}
    >
      <label htmlFor={selectId} className="sr-only">
        {text}
      </label>
      {icon}
      <select
        id={selectId}
        name={type === "property" ? "propertyType" : "budget"}
        suppressHydrationWarning
        value={currentValue}
        onChange={callback}
        className="ds-bg-form focus:ds-bg-card ds-text-secondary focus:ds-text-primary focus:ds-border-focus focus:ring-ring/25 ds-transition-fast h-13 w-full cursor-pointer appearance-none rounded-md border border-transparent ps-11 pe-9 text-sm font-medium focus:ring-2 focus:outline-none"
      >
        <option value="">{text}</option>
        {options.map(option => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        className="ds-text-secondary pointer-events-none absolute inset-e-3.5 h-4 w-4"
        strokeWidth={2}
        aria-hidden="true"
      />
    </div>
  );
}
