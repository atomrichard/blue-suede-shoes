import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function TopDIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <polyline
        points="26 21 20 15 14 21"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
      <polyline
        points="26 25 20 19 14 25"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
    </IconBase>
  );
}
