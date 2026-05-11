import type { ReactNode } from "react";

import type { IconProps } from "./types.js";

type IconBaseProps = Omit<IconProps, "title" | "viewBox"> & {
  children: ReactNode;
  title?: string | undefined;
  viewBox: string;
};

export function IconBase({ children, title, viewBox, ...props }: IconBaseProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}
