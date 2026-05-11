import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function PlusIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <line
        x1={12}
        y1={19.5}
        x2={27}
        y2={19.5}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={1}
      />
      <line
        x1={19.5}
        y1={12}
        x2={19.5}
        y2={27}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={1}
      />
    </IconBase>
  );
}
