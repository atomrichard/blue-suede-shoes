import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function AskIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <path
        d="M19,24c0-4,3-5,3-8s-2-4-4-4h-2"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={4}
      />
      <circle
        cx={19}
        cy={28}
        r={2}
        fill={primaryColor}
      />
    </IconBase>
  );
}
