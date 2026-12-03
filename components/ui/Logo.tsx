import Link from "next/link";
import { cn } from "@/lib/utils";
import { company } from "@/data/company";

type LogoProps = {
  className?: string;
  variant?: "default" | "light";
  stacked?: boolean;
};

export function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-9 w-9", className)}
      aria-hidden="true"
    >
      <path
        d="M16 2.5L27 7.2V15.1C27 22.1 22.3 28.1 16 29.5C9.7 28.1 5 22.1 5 15.1V7.2L16 2.5Z"
        fill="currentColor"
      />
      <path
        d="M11.2 16.1L14.3 19.2L20.8 12.6"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className, variant = "default", stacked = false }: LogoProps) {
  const light = variant === "light";

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex rounded-lg",
        stacked ? "flex-col items-start gap-0.5" : "items-center gap-2.5",
        className
      )}
      aria-label={`${company.name} home`}
    >
      <span className={cn(light ? "text-white" : "text-purple-600")}>
        <ShieldIcon />
      </span>
      <span
        className={cn(
          stacked
            ? "text-[10px] font-bold uppercase tracking-[0.14em]"
            : "text-base font-bold tracking-tight sm:text-lg",
          light ? "text-white" : "text-foreground"
        )}
      >
        {stacked ? "Ethical Technology" : "Ethical Technology"}
      </span>
    </Link>
  );
}
