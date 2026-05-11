import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function CardIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <rect
        x={6}
        y={11}
        width={28}
        height={18}
        fill={primaryColor}
      />
      <rect
        x={14}
        y={18}
        width={12}
        height={2}
        fill={secondaryColor}
      />
      <rect
        x={16}
        y={21}
        width={8}
        height={1}
        fill={secondaryColor}
      />
    </IconBase>
  );
}
