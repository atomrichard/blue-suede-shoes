import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function ArticleIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <polyline
        points="28 28 20 12 12 28"
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <line
        x1={14}
        y1={23}
        x2={26}
        y2={23}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </IconBase>
  );
}
