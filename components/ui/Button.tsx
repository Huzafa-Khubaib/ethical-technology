import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "dark" | "outline" | "ghost" | "white" | "gradient";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-[#7C3AED] to-[#004395] text-white border-0 shadow-lg shadow-[#7C3AED]/30",
  gradient:
    "bg-gradient-to-r from-[#7C3AED] to-[#004395] text-white border-0 shadow-lg shadow-[#7C3AED]/35 hover:shadow-[#22D3EE]/30",
  secondary:
    "border border-[var(--card-border)] bg-white/5 text-foreground backdrop-blur-xl hover:bg-white/10",
  dark: "bg-ink-900 text-white hover:bg-black border border-ink-900",
  outline:
    "border border-[var(--card-border)] bg-transparent text-foreground hover:border-[#22D3EE]",
  ghost: "bg-transparent text-foreground hover:bg-white/5",
  white:
    "bg-white text-[#3F008E] border border-white hover:bg-purple-50 shadow-sm",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-5 text-sm rounded-full",
  md: "h-11 px-6 text-sm rounded-full",
  lg: "h-12 px-8 text-base rounded-full",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonAsButton | ButtonAsLink) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-medium transition duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:hover:transform-none",
    variants[variant],
    sizes[size],
    className
  );

  if ("href" in props && props.href) {
    const { href, target, rel } = props;
    return (
      <Link href={href} target={target} rel={rel} className={classes}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
