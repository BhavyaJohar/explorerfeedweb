import React from "react";

interface LayoutContainerProps {
  children: React.ReactNode;
}

export function LayoutContainer({ children }: LayoutContainerProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] via-[#F5F7FA] to-[#EAF4FF] text-slate-900">
      {children}
    </div>
  );
}
