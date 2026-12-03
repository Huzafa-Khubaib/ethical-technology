import { cn } from "@/lib/utils";

export function GradientFrame({
  children,
  className,
  spin = false,
}: {
  children: React.ReactNode;
  className?: string;
  spin?: boolean;
}) {
  return (
    <div className={cn("relative h-full overflow-hidden rounded-3xl p-px", className)}>
      <div
        aria-hidden
        className={cn(
          "border-spin-base pointer-events-none absolute left-1/2 top-1/2 h-[170%] w-[170%] bg-[conic-gradient(from_0deg,#7C3AED,#3B82F6,#22D3EE,#7C3AED)]",
          spin && "animate-border-spin"
        )}
      />
      <div className="relative h-full rounded-[23px] bg-[var(--card-solid)] backdrop-blur-xl">
        {children}
      </div>
    </div>
  );
}
