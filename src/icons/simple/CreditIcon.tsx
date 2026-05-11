import { IconBase } from "../IconBase.js";
import type { IconProps } from "../types.js";

export function CreditIcon({
  primaryColor = "currentColor",
  secondaryColor = "#fff",
  title,
  ...props
}: IconProps) {
  const svgProps = props as Omit<IconProps, "viewBox">;

  return (
    <IconBase viewBox="0 0 40 40" title={title} {...svgProps}>
      <line
        x1={19}
        y1={14}
        x2={29}
        y2={14}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <line
        x1={19}
        y1={18}
        x2={29}
        y2={18}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <line
        x1={19}
        y1={22}
        x2={29}
        y2={22}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <line
        x1={19}
        y1={26}
        x2={29}
        y2={26}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <line
        x1={11}
        y1={14}
        x2={17}
        y2={14}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <line
        x1={11}
        y1={18}
        x2={17}
        y2={18}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <line
        x1={11}
        y1={22}
        x2={17}
        y2={22}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <line
        x1={11}
        y1={26}
        x2={17}
        y2={26}
        fill="none"
        stroke={primaryColor}
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </IconBase>
  );
}
