import { cn } from "@/lib/utils";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  as?: "div" | "article" | "li";
};

export function Card({
  children,
  className,
  hover = true,
  as: Tag = "div",
}: CardProps) {
  return (
    <Tag className={cn("pro-card p-6", hover && "", className)}>
      {children}
    </Tag>
  );
}
