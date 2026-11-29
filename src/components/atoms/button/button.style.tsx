import type { ButtonSize, ButtonState, ButtonVariant } from "./button.type";

const iconGap = `gap-[8px] hover:gap-[16px] active:gap-[10px]`;

export const buttonSizeVariants: Record<ButtonSize, string> = {
  sm: `h-[40px] text-[14px]`,
  md: `h-[48px] text-[16px]`,
  lg: `h-[56px] text-[18px] font-medium min-w-[143px] hover:min-w-[153px]`,
};

export const buttonVariants: Record<
  ButtonVariant,
  Record<ButtonState, string>
> = {
  primary: {
    default: `border border-primary-500 bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-400 cursor-pointer ${iconGap}`,
    disabled: `bg-primary-200 text-white cursor-not-allowed ${iconGap}`,
  },
  secondary: {
    default: `bg-secondary-500 text-white hover:bg-secondary-700 active:bg-secondary-400 cursor-pointer ${iconGap}`,
    disabled: `bg-secondary-200 text-white cursor-not-allowed ${iconGap}`,
  },
  tertiary: {
    default: `text-black bg-transparent hover:text-neutral-900 active:text-neutral-800 cursor-pointer ${iconGap}`,
    disabled: `text-neutral-600 bg-transparent cursor-not-allowed ${iconGap}`,
  },
  link: {
    default: `text-primary-500 bg-transparent hover:text-primary-600 active:text-primary-400 cursor-pointer ${iconGap}`,
    disabled: `text-primary-200 bg-transparent cursor-not-allowed ${iconGap}`,
  },
  danger: {
    default: `bg-danger-500 text-white hover:bg-danger-700 active:bg-danger-400 cursor-pointer ${iconGap}`,
    disabled: `bg-danger-200 text-white cursor-not-allowed ${iconGap}`,
  },
  outline: {
    default: `border border-width-md border-primary-500 text-primary-500 bg-transparent hover:border-primary-600 hover:text-primary-600 active:border-primary-400 active:text-primary-400 cursor-pointer ${iconGap}`,
    disabled: `border border-width-md border-primary-100 text-primary-100 bg-transparent cursor-not-allowed ${iconGap}`,
  },
};
