import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function CodeIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <polyline
        points="25 26 31 20 25 14"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
      <polyline
        points="15 14 9 20 15 26"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
      <line
        x1={17}
        y1={28}
        x2={23}
        y2={12}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
    </IconBase>
  );
}
