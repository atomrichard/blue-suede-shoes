import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function RightIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <polyline
        points="17 26 23 20 17 14"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
      />
    </IconBase>
  );
}
