import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function ButtonIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <circle
        cx={20}
        cy={20}
        r={14}
        fill={primaryColor}
      />
      <circle
        cx={17}
        cy={23}
        r={2}
        fill={secondaryColor}
      />
      <circle
        cx={23}
        cy={23}
        r={2}
        fill={secondaryColor}
      />
      <circle
        cx={23}
        cy={17}
        r={2}
        fill={secondaryColor}
      />
      <circle
        cx={17}
        cy={17}
        r={2}
        fill={secondaryColor}
      />
    </IconBase>
  );
}
