import type {
  ButtonOnlyIconSize,
  ButtonOnlyIconVariant,
  ButtonOnlyIconState,
} from "./buttonOnlyIcon.type";

export const buttonOnlyIconSizeVariants: Record<ButtonOnlyIconSize, string> = {
  sm: "size-10",
  md: "size-12",
  lg: "size-14",
};

export const buttonOnlyIconVariants: Record<
  ButtonOnlyIconVariant,
  Record<ButtonOnlyIconState, string>
> = {
  primary: {
    default:
      "bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-400",
    disabled: "bg-primary-200 text-white cursor-not-allowed",
  },
  secondary: {
    default:
      "bg-secondary-500 text-white hover:bg-secondary-700 active:bg-secondary-400",
    disabled: "bg-neutral-200 text-white cursor-not-allowed",
  },
  danger: {
    default:
      "bg-danger-500 text-white hover:bg-danger-700 active:bg-danger-400",
    disabled: "bg-danger-200 text-white cursor-not-allowed",
  },
  outline: {
    default:
      "border border-width-md border-primary-500 text-primary-500 bg-transparent hover:border-primary-600 hover:text-primary-600 active:border-primary-400 active:text-primary-400",
    disabled:
      "border border-width-md border-primary-100 text-primary-100 bg-transparent cursor-not-allowed",
  },
};
