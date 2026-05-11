import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function TextIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <line
        x1={12}
        y1={13}
        x2={28}
        y2={13}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={4}
      />
      <line
        x1={20}
        y1={13}
        x2={20}
        y2={29}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={4}
      />
    </IconBase>
  );
}
