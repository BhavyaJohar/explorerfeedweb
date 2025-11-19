interface FitScoreBadgeProps {
  score: number;
}

export function FitScoreBadge({ score }: FitScoreBadgeProps) {
  const pct = Math.round(score * 100);
  const variant =
    pct >= 80
      ? { bg: "bg-[#1FBF97]/10", text: "text-[#1FBF97]" }
      : pct >= 60
        ? { bg: "bg-[#F59E0B]/10", text: "text-[#F59E0B]" }
        : { bg: "bg-[#EF4444]/10", text: "text-[#EF4444]" };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${variant.bg} ${variant.text}`}
    >
      <span className="h-2 w-2 rounded-full bg-current opacity-90" />
      Fit Score: {pct}%
    </span>
  );
}
