import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function ImageIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <rect
        x={9}
        y={11}
        width={18}
        height={14}
        fill={secondaryColor}
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <rect
        x={13}
        y={15}
        width={18}
        height={14}
        fill={secondaryColor}
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </IconBase>
  );
}
