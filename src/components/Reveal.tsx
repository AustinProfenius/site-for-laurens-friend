import { type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article";
};

export function Reveal({ children, className, delay = 0, as: Tag = "div" }: Props) {
  const style: CSSProperties = delay
    ? { animationDelay: `${delay}s` }
    : {};
  return (
    <Tag className={cn("reveal-on-mount", className)} style={style}>
      {children}
    </Tag>
  );
}
