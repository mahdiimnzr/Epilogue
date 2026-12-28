"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon, IconSvgElement } from "@hugeicons/react";
import {
  Calendar03Icon,
  House04Icon,
  MoneyExchange02Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { DateObject } from "react-multi-date-picker";
import Button from "@/components/atoms/button/Button";
import FilterInput from "@/components/molecules/inputs/filterInput/FilterInput";
import { useGetLocations } from "@/hooks/queries/useGetLocations";
import { ILocations } from "@/core/types/locations/locations.types";
import { getToday, getTomorrow } from "@/utils/getToday";
import { getUtcTimestamp } from "@/utils/date";
import ThemedDatePicker from "@/components/molecules/themedDatePicker/ThemedDatePicker";

type SearchMode = "reservation" | "rental" | "mortgage";
interface ISearchModes {
  label: string;
  value: SearchMode;
  Icon: IconSvgElement;
}

const routeByMode: Record<SearchMode, string> = {
  reservation: "/fastReserve",
  rental: "/mortgage-rent",
  mortgage: "/mortgage-rent",
};

const searchModes: ISearchModes[] = [
  { label: "رزرو ملک", value: "reservation", Icon: Calendar03Icon },
  { label: "اجاره ملک", value: "rental", Icon: House04Icon },
  { label: "رهن ملک", value: "mortgage", Icon: MoneyExchange02Icon },
];

const guestItems = [
  { label: "۱ نفر", value: "1" },
  { label: "۲ نفر", value: "2" },
  { label: "۳ نفر", value: "3" },
  { label: "۴ نفر", value: "4" },
  { label: "۵ نفر یا بیشتر", value: "5+" },
];

const toMidnight = (date: DateObject) =>
  new DateObject(date).set({ hour: 0, minute: 0, second: 0, millisecond: 0 });

const HeroFilter = () => {
  const router = useRouter();

  const [mode, setMode] = useState<SearchMode>("reservation");
  const [destination, setDestination] = useState<string | null>(null);
  const [today, setToday] = useState<DateObject | null>(null);
  const [startDate, setStartDate] = useState<DateObject | null>(null);
  const [endDate, setEndDate] = useState<DateObject | null>(null);

  const { data, isLoading } = useGetLocations();

  const locations = useMemo(
    () =>
      (data?.data ?? []).map((loc: ILocations) => ({
        ...loc,
        label: loc.areaName,
        value: loc.areaName,
      })),
    [data],
  );

  useEffect(() => {
    setToday(getToday());
    setStartDate(getToday());
    setEndDate(getTomorrow());
  }, []);

  const handleStartDateChange = (date: DateObject | null) => {
    if (!date || Array.isArray(date)) return;

    const selected = toMidnight(date);
    setStartDate(selected);

    if (!endDate || getUtcTimestamp(endDate) <= getUtcTimestamp(selected)) {
      setEndDate(new DateObject(selected).add(1, "day"));
    }
  };

  const handleEndDateChange = (date: DateObject | null) => {
    if (!date || Array.isArray(date)) return;

    const selected = toMidnight(date);
    if (startDate && getUtcTimestamp(selected) <= getUtcTimestamp(startDate)) {
      return;
    }

    setEndDate(selected);
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (destination) params.set("location", destination);

    const query = params.toString();
    router.push(`${routeByMode[mode]}${query ? `?${query}` : ""}`);
  };
  return (
    <div className="w-full">
      <div className="mb-3 flex flex-wrap items-center justify-start gap-2">
        {searchModes.map((item, index) => (
          <Fragment key={index}>
            <Button
              key={item.value}
              size="sm"
              state={mode === item.value ? "default" : "disabled"}
              variant={mode === item.value ? "primary" : "outline"}
              onClick={() => setMode(item.value)}
              startIcon={
                <HugeiconsIcon icon={item.Icon} className={`size-6`} />
              }
              className="px-3! font-semibold cursor-pointer"
            >
              {item.label}
            </Button>
            {index !== searchModes.length - 1 ? (
              <div className="h-4 w-0.5 bg-primary-100 rounded-3xl" />
            ) : null}
          </Fragment>
        ))}
      </div>
      <div className="flex w-full flex-col gap-4 rounded-[28px] bg-default-white p-4 shadow-lgm lg:flex-row lg:items-end lg:gap-5 lg:rounded-[30px] lg:px-5 lg:py-6">
        <div className="grid min-w-0 flex-1 grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 2xl:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <FilterInput
              size="default"
              items={!isLoading && locations}
              isTitle="انتخاب مقصد"
              placeHolder="استان، شهر، اقامتگاه ..."
              onValueChange={(value) =>
                setDestination(value ? value.value : null)
              }
              className="w-full!"
            />
          </div>
          <ThemedDatePicker
            label="تاریخ ورود"
            onChange={handleStartDateChange}
            value={startDate}
            minDate={today ?? undefined}
            className="w-auto!"
          />
          <ThemedDatePicker
            label="تاریخ خروج"
            onChange={handleEndDateChange}
            value={endDate}
            minDate={
              startDate ? new DateObject(startDate).add(1, "day") : undefined
            }
            className="w-auto!"
          />
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <FilterInput
              items={guestItems}
              isTitle="تعداد نفرات"
              placeHolder="وارد کنید ..."
              className="w-full!"
            />
          </div>
        </div>
        <Button
          size="md"
          state={destination ? "default" : "disabled"}
          variant="primary"
          className="w-full shrink-0 lg:w-auto"
          onClick={handleSearch}
          startIcon={<HugeiconsIcon icon={Search01Icon} className="h-5 w-5" />}
          disabled={destination ? false : true}
        >
          جستجو کن
        </Button>
      </div>
    </div>
  );
};

export default HeroFilter;
