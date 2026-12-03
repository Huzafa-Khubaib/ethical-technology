import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "dark" | "outline" | "ghost" | "white" | "gradient";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-purple-600 text-white hover:bg-purple-700 border border-purple-600",
  gradient:
    "bg-gradient-to-r from-purple-600 to-purple-800 text-white border-0 hover:brightness-110",
  secondary:
    "bg-white text-ink-900 border border-ink-900 hover:bg-ink-100 dark:bg-transparent dark:text-white dark:border-white/40",
  dark: "bg-ink-900 text-white hover:bg-black border border-ink-900",
  outline:
    "border border-ink-900/20 bg-transparent text-ink-900 hover:border-purple-600 hover:text-purple-600 dark:text-white dark:border-white/20",
  ghost: "bg-transparent text-ink-900 hover:bg-ink-100 dark:text-white dark:hover:bg-white/5",
  white:
    "bg-white text-purple-700 border border-white hover:bg-purple-50 shadow-sm",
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
    "inline-flex items-center justify-center gap-2 font-medium transition duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 disabled:pointer-events-none disabled:opacity-50",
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
