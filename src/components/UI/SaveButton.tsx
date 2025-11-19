import React from "react";

interface SaveButtonProps {
  active: boolean;
  onToggle: () => void;
  label?: string;
  size?: "sm" | "md";
  className?: string;
  disabled?: boolean;
}

export function SaveButton({
  active,
  onToggle,
  label = "Save",
  size = "md",
  className = "",
  disabled,
}: SaveButtonProps) {
  const dimensions = size === "sm" ? "h-9 w-9" : "h-11 w-11";

  const color = active ? "text-[#003366]" : "text-gray-400";

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={onToggle}
      disabled={disabled}
      className={`group inline-flex items-center justify-center rounded-full border border-[#E0E4EC] bg-white text-[#003366] shadow-sm transition hover:scale-105 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366] disabled:cursor-not-allowed disabled:opacity-60 ${dimensions} ${color} ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={active ? "#003366" : "none"}
        stroke={active ? "#003366" : "#9CA3AF"}
        strokeWidth="1.8"
        className="h-5 w-5 drop-shadow-sm"
      >
        <path d="M12 21.35 10.55 20.1C6.4 16.45 4 14.24 4 11.5 4 9 6 7 8.5 7c1.54 0 3.04.99 3.57 2.36h.86C13.96 7.99 15.46 7 17 7 19.5 7 21.5 9 21.5 11.5c0 2.74-2.4 4.95-6.55 8.6Z" />
      </svg>
    </button>
  );
}
