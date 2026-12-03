import { techStack } from "@/data/services";

export function LogoMarquee() {
  const names = techStack.map((item) => item.name);
  const loop = [...names, ...names];

  return (
    <div className="overflow-hidden">
      <div className="anim-marquee flex w-max items-center gap-12 py-1">
        {loop.map((name, index) => (
          <span
            key={`${name}-${index}`}
            aria-hidden={index >= names.length}
            className="font-mono text-sm text-[var(--muted)]"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
