import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function HomeIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <polygon
        points="20 13 12 21 15 21 15 28 20 28 20 24 22 24 22 28 25 28 25 21 28 21 20 13"
        fill={primaryColor}
      />
    </IconBase>
  );
}
