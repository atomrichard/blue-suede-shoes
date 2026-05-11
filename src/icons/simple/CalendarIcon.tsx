import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function CalendarIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <rect
        x={6}
        y={7}
        width={28}
        height={26}
        fill={primaryColor}
      />
      <polyline
        points="17 17 21 14 21 28"
        fill="none"
        stroke={secondaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </IconBase>
  );
}
