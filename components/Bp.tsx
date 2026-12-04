import type { CSSProperties, ElementType, ReactNode } from "react";

// Blueprint frame from the design system: a 1px border with registration marks at each corner.
export function Bp({
  as: Tag = "div",
  className = "",
  dark = false,
  style,
  children,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  dark?: boolean;
  style?: CSSProperties;
  children: ReactNode;
  [key: string]: unknown;
}) {
  return (
    <Tag className={`bp${dark ? " bp-dark" : ""} ${className}`} style={style} {...rest}>
      <span className="c tl" />
      <span className="c tr" />
      <span className="c bl" />
      <span className="c br" />
      {children}
    </Tag>
  );
}
