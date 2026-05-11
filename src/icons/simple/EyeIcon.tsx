import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function EyeIcon({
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
        r={6}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={1}
      />
      <circle
        cx={20}
        cy={20}
        r={3}
        fill={primaryColor}
      />
      <rect
        x={20}
        y={17}
        width={3}
        height={3}
        fill={secondaryColor}
      />
      <path
        d="M32,20s-6,6-12,6-12-6-12-6c0,0,6-6,12-6s12,6,12,6Z"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </IconBase>
  );
}
