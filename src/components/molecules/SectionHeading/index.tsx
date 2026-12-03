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
              <span className="text-white text-[14px] font-semibold">
                {timeLabel}
              </span>
              <HugeiconsIcon
                icon={ClockHour2Icon}
                className="size-5 text-white"
              />
            </div>
          )}
          {subtitle && (
            <span
              className={`text-[20px] font-bold ${
                timeLabel ? "text-red-500" : "text-primary-600"
              }`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
      <h2 className="text-[40px] font-semibold text-gray-900 dark:text-white">
        {title}
      </h2>
    </div>
  );
};

export default SectionHeading;
