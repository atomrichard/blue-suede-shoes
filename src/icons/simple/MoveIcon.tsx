import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function MoveIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <line
        x1={25.5}
        y1={28}
        x2={25.5}
        y2={15}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={1}
      />
      <line
        x1={14.5}
        y1={11}
        x2={14.5}
        y2={24}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={1}
      />
      <polygon
        points="14.5 28 11 22 14.5 24 18 22 14.5 28"
        fill={primaryColor}
      />
      <polygon
        points="25.5 11 29 17 25.5 15 22 17 25.5 11"
        fill={primaryColor}
      />
    </IconBase>
  );
}
