import { cn } from "@/lib/utils";

interface PlaceholderBadgeProps {
  label?: string;
  className?: string;
}

export function PlaceholderBadge({
  label = "Placeholder",
  className,
}: PlaceholderBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-dashed border-accent/50 bg-accent-soft/70 px-2.5 py-0.5 text-[11px] font-medium text-accent",
        className
      )}
    >
      {label}
    </span>
  );
}
