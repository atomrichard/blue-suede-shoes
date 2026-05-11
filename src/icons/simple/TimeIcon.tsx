import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function TimeIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <line
        x1={11}
        y1={9}
        x2={29}
        y2={9}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <line
        x1={11}
        y1={31}
        x2={29}
        y2={31}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <rect
        x={13}
        y={11}
        width={1}
        height={18}
        fill={primaryColor}
      />
      <rect
        x={26}
        y={11}
        width={1}
        height={18}
        fill={primaryColor}
      />
      <path
        d="M16,12s0,8,4,8,4-8,4-8h-8Z"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <path
        d="M24,28s0-8-4-8-4,8-4,8h8Z"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </IconBase>
  );
}
