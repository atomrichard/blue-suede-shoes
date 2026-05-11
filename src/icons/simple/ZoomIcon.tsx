import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function ZoomIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <line
        x1={22}
        y1={22}
        x2={28}
        y2={28}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={4}
      />
      <circle
        cx={18}
        cy={18}
        r={6}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={4}
      />
    </IconBase>
  );
}
