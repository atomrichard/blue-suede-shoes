import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function MenuIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <line
        x1={10}
        y1={13}
        x2={30}
        y2={13}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={4}
      />
      <line
        x1={10}
        y1={20}
        x2={30}
        y2={20}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={4}
      />
      <line
        x1={10}
        y1={27}
        x2={30}
        y2={27}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={4}
      />
    </IconBase>
  );
}
