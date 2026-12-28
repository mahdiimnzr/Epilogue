import { ClockHour2Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { FC } from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  timeLabel?: string;
}

const SectionHeading: FC<SectionHeadingProps> = ({
  title,
  subtitle,
  timeLabel,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-4">
      {(subtitle || timeLabel) && (
        <div className="flex items-center justify-center gap-2">
          {timeLabel && (
            <div className="flex items-center gap-2 rounded-full bg-red-500 px-3 py-2 shadow-sm">
              <span className="text-white lg:text-[14px] text-[12px] font-semibold">
                {timeLabel}
              </span>
              <HugeiconsIcon
                icon={ClockHour2Icon}
                className="lg:size-5 size-4 text-white"
              />
            </div>
          )}
          {subtitle && (
            <span
              className={`lg:text-[20px] text-base font-bold ${
                timeLabel ? "text-red-500" : "text-primary-600"
              }`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
      <h2 className="lg:text-[40px] text-[20px] font-semibold text-gray-900 dark:text-white">
        {title}
      </h2>
    </div>
  );
};

export default SectionHeading;
