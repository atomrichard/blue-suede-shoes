import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function PlayIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <polygon
        points="15 27 27 20 15 13 15 27"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </IconBase>
  );
}
