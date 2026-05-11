import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function PointIcon({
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
        r={10}
        fill={primaryColor}
      />
      <circle
        cx={20}
        cy={20}
        r={6}
        fill={primaryColor}
        stroke={secondaryColor}
        strokeMiterlimit={10}
        strokeWidth={4}
      />
    </IconBase>
  );
}
