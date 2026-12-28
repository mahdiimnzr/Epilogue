"use client";

import { FC } from "react";
import DatePicker, { DateObject } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import "react-multi-date-picker/styles/backgrounds/bg-dark.css";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

interface IProps {
  label: string;
  value: DateObject | null;
  onChange: (date: DateObject | null) => void;
  minDate?: DateObject;
  maxDate?: DateObject;
  className?: string;
}

const ThemedDatePicker: FC<IProps> = ({
  label,
  value,
  onChange,
  minDate,
  maxDate,
  className,
}) => {
  const { theme } = useTheme();

  return (
    <div className={cn("min-w-0 w-full sm:w-60", className)}>
      <label className="mb-2 block text-base text-default-text font-semibold">
        {label}
      </label>
      <DatePicker
        value={value}
        onChange={onChange}
        calendar={persian}
        locale={persian_fa}
        format="YYYY/M/D"
        minDate={minDate}
        maxDate={maxDate}
        calendarPosition="bottom-right"
        inputClass="!h-10 !py-6 w-full! text-neutral-dark-300 dark:text-neutral-400 font-normal !rounded-full !border-0 !bg-[#F0F0F3] !px-4 !pl-10 !text-base !outline-none dark:!bg-[#353535]"
        containerClassName="w-full!"
        portal
        zIndex={9999}
        className={theme === "dark" ? "bg-dark" : ""}
      />
    </div>
  );
};

export default ThemedDatePicker;
