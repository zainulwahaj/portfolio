import { cn } from "@/lib/cn";

export function SectionLabel({
  number,
  label,
  className,
}: {
  number: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3 tag", className)}>
      <span className="text-paper-dim">{number}</span>
      <span className="h-px w-8 bg-white/15" />
      <span className="text-paper">{label}</span>
    </div>
  );
}
