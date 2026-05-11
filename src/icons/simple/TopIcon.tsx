import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function TopIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <polyline
        points="26 23 20 17 14 23"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
    </IconBase>
  );
}
