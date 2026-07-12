import { cn } from "@/lib/cn";

type Tone = "brand" | "accent" | "neutral" | "success";

const toneClasses: Record<Tone, string> = {
  brand: "bg-teal-50 text-teal-700 ring-1 ring-teal-600/20",
  accent: "bg-orange-50 text-orange-700 ring-1 ring-orange-600/20",
  neutral: "bg-slate-100 text-slate-700 ring-1 ring-slate-600/10",
  success: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
