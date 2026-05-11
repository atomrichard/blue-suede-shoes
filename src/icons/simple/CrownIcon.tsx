import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function CrownIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <rect
        x={11}
        y={30}
        width={18}
        height={2}
        fill={primaryColor}
      />
      <circle
        cx={11}
        cy={14}
        r={2.5}
        fill={primaryColor}
      />
      <circle
        cx={20}
        cy={10}
        r={2.5}
        fill={primaryColor}
      />
      <circle
        cx={29}
        cy={14}
        r={2.5}
        fill={primaryColor}
      />
      <polygon
        points="24 20 20 10 16 20 11 15 11 28 29 28 29 15 24 20"
        fill={primaryColor}
      />
    </IconBase>
  );
}
