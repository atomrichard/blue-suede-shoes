import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function QuoteIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <circle
        cx={20}
        cy={20}
        r={8}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
      <line
        x1={23}
        y1={23}
        x2={28}
        y2={28}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
    </IconBase>
  );
}
