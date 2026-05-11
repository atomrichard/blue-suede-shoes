import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function RightDIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <polyline
        points="19 26 25 20 19 14"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
      <polyline
        points="15 26 21 20 15 14"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
    </IconBase>
  );
}
