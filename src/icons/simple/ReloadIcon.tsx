import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function ReloadIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <polygon
        points="18 12.5 24 9 22 12.5 24 16 18 12.5"
        fill={primaryColor}
      />
      <polygon
        points="24 28.5 18 32 20 28.5 18 25 24 28.5"
        fill={primaryColor}
      />
      <polyline
        points="21 28.5 12.5 28.5 12.5 12.5 16 12.5"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
      <polyline
        points="21 12.5 28.5 12.5 28.5 28.5 26 28.5"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
    </IconBase>
  );
}
