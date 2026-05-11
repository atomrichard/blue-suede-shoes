import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function HeartIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <path
        d="M24,12c-2,0-4,2-4,4,0-2-2-4-4-4s-4,2-4,5c0,5,8,11,8,11,0,0,8-6,8-11s-2-5-4-5Z"
        fill={primaryColor}
      />
    </IconBase>
  );
}
