"use client";
import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "./useInView";

// Fades and lifts its content in when scrolled into view. `delay` staggers siblings.
export function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  style,
  children,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  delay?: number;
  style?: CSSProperties;
  children: ReactNode;
  [key: string]: unknown;
}) {
  const [ref, inView] = useInView<HTMLElement>(0.15);
  return (
    <Tag
      ref={ref}
      className={`reveal${inView ? " is-in" : ""} ${className}`}
      {...rest}
      style={{ ...style, "--d": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
