import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function CloseWIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <line
        x1={15}
        y1={25}
        x2={25}
        y2={15}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <line
        x1={15}
        y1={15}
        x2={25}
        y2={25}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </IconBase>
  );
}
