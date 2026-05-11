import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement> & {
  primaryColor?: string;
  secondaryColor?: string;
  title?: string;
};
