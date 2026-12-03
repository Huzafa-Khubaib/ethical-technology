import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  /** Use **word** in title to highlight like Provelopers */
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

function renderTitle(title: string) {
  const parts = title.split(/\*\*(.*?)\*\*/g);
  if (parts.length === 1) return title;

  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <span
        key={index}
        className="bg-gradient-to-r from-[#BB9AFF] via-[#ADC6FF] to-[#22D3EE] bg-clip-text text-transparent"
      >
        {part}
      </span>
    ) : (
      <span key={index}>{part}</span>
    )
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 max-w-3xl md:mb-12",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-purple-600">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl sm:tracking-[-1px]">
        {renderTitle(title)}
      </h2>
      {description ? (
        <p className="muted mt-4 text-base leading-relaxed sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
