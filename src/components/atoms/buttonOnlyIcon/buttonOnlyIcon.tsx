"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import {
  buttonOnlyIconSizeVariants,
  buttonOnlyIconVariants,
} from "./buttonOnlyIcon.style";
import type { IButtonOnlyIconProps } from "./buttonOnlyIcon.type";
import { FC } from "react";

const ButtonOnlyIcon: FC<IButtonOnlyIconProps> = ({
  size = "md",
  variant = "primary",
  state = "default",
  hasIcon = true,
  onClick,
  children,
  className,
  icon = ArrowLeft01Icon,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={state === "disabled"}
      className={cn(
        "inline-flex items-center justify-center rounded-full transition-all duration-200 cursor-pointer focus:outline-none",
        buttonOnlyIconSizeVariants[size],
        buttonOnlyIconVariants[variant][state],
        className,
      )}
    >
      {hasIcon && (
        <HugeiconsIcon
          icon={icon}
          size={24}
          color="currentColor"
          strokeWidth={1.5}
        />
      )}
      {children}
    </button>
  );
};

export default ButtonOnlyIcon;
