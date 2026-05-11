import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function PaperIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <rect
        x={12}
        y={10}
        width={16}
        height={20}
        fill={primaryColor}
      />
      <line
        x1={14}
        y1={13}
        x2={26}
        y2={13}
        fill="none"
        stroke={secondaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <line
        x1={14}
        y1={17}
        x2={23}
        y2={17}
        fill="none"
        stroke={secondaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <line
        x1={14}
        y1={21}
        x2={26}
        y2={21}
        fill="none"
        stroke={secondaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <line
        x1={14}
        y1={25}
        x2={23}
        y2={25}
        fill="none"
        stroke={secondaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </IconBase>
  );
}
