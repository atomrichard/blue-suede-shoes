import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function BottomDIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <polyline
        points="14 19 20 25 26 19"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
      <polyline
        points="14 15 20 21 26 15"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
    </IconBase>
  );
}
