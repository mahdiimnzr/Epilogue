import { IconSvgElement } from "@hugeicons/react";
import { MouseEvent } from "react";

export type ButtonOnlyIconSize = "sm" | "md" | "lg";

export type ButtonOnlyIconVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "danger";

export type ButtonOnlyIconState = "default" | "disabled";

export interface IButtonOnlyIconProps {
  size?: ButtonOnlyIconSize;
  variant?: ButtonOnlyIconVariant;
  state?: ButtonOnlyIconState;
  onClick?: (e: MouseEvent<HTMLElement>) => void | Promise<void>;
  children?: React.ReactNode;
  hasIcon?: boolean;
  className?: string;
  icon?: IconSvgElement;
}
