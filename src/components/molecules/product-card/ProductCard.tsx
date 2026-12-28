"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  StarIcon,
  Location01Icon,
  Bathtub01Icon,
  BedIcon,
  CarParking02Icon,
  User02Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import type { ProductCardProps } from "./product-card.types";
import ImageFallback from "../ImageFallBack/ImageFallBack";
import Checkbox from "../../atoms/checkbox/Checkbox";
import formatPrice from "@/lib/formatters/price";
import { FC } from "react";

const ProductCard: FC<ProductCardProps> = ({
  title,
  address,
  rating,
  bedrooms,
  bathrooms,
  guests,
  parking,
  monthlyRent,
  pricePerNight,
  off,
  originalPrice,
  className,
  onClick,
  onDetailsClick,
  slides,
  selectableForCompare,
  isCompared = false,
  onToggleCompare,
}) => {
  const isOff = typeof off === "number" && off > 0;

  return (
    <article
      dir="rtl"
      className={cn(
        "group w-full overflow-hidden rounded-[28px]",
        "bg-white border border-gray-200 dark:border-none",
        "dark:bg-[#272727] dark:text-white",
        isCompared && "ring-2 ring-[#1e3a8a] dark:ring-blue-400",
        className,
      )}
      onClick={onClick}
    >
      <div
        onClick={onDetailsClick}
        className="relative aspect-340/210 w-full overflow-hidden bg-natural-200"
      >
        <div className="relative size-full max-h-71.5">
          <ImageFallback
            src={slides ? slides[0]?.src : null}
            alt={slides ? slides[0]?.alt : "یافت نشد"}
            fill
            className="object-cover transform-[scale(1.2)] group-hover:transform-[scale(1)] transition-all"
            sizes="(min-width: 1024px) 55vw, 100vw"
          />
        </div>
        <div className="absolute right-3 top-3 flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full bg-primary-500 px-2 md:py-1 py-2 text-[14px] font-semibold text-white">
            <span className="md:text-[14px] text-[12px] text-white mt-1">
              {rating.toFixed(1)}
            </span>
            <HugeiconsIcon
              icon={StarIcon}
              className="text-white md:size-6 size-5.5"
              strokeWidth={1.5}
            />
          </div>
          {isOff && (
            <div className="rounded-full bg-red-600 p-2 mt-1">
              <span className="md:text-[14px] text-[12px] font-semibold text-white">
                % {off.toFixed(0)}
              </span>
            </div>
          )}
        </div>

        {selectableForCompare && (
          <div
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleCompare?.();
            }}
            className="absolute top-3 left-3 z-10 flex cursor-pointer items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-gray-800 shadow-sm backdrop-blur-xs transition-transform hover:scale-105 dark:bg-[#1e1e1e]/95 dark:text-white"
          >
            <Checkbox
              id={`compare-${title}`}
              checked={isCompared}
              label="مقایسه"
              labelClassName="cursor-pointer text-xs font-bold"
            />
          </div>
        )}

        <div className="absolute inset-x-3 bottom-3 flex items-center gap-1 text-right text-[16px] text-white">
          <HugeiconsIcon icon={Location01Icon} className="size-6 text-white" />
          <span className="line-clamp-1 md:text-base text-[14px] font-medium text-white">
            {address}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-3 px-4 py-5">
        <h3 className="line-clamp-1 md:text-[24px] text-[18px] font-bold">
          {title}
        </h3>
        <div className="flex flex-wrap items-center md:gap-3 gap-1.5 gap-y-2 md:text-[16px] text-[14px] text-[#a6a6a6] dark:text-natural-300">
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <HugeiconsIcon icon={BedIcon} className="md:size-5.5 size-4.5" />
            {bedrooms} خواب
          </span>

          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <HugeiconsIcon
              icon={Bathtub01Icon}
              className="md:size-5.5 size-4.5"
            />
            {bathrooms} حمام
          </span>

          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <HugeiconsIcon icon={User02Icon} className="md:size-5.5 size-4.5" />{" "}
            {guests} نفر
          </span>

          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <HugeiconsIcon
              icon={CarParking02Icon}
              className="md:size-5.5 size-4.5"
            />{" "}
            {parking} پارکینگ
          </span>
        </div>
        <div className="flex min-h-13.5 items-center justify-center line-clamp-1  gap-3 rounded-2xl bg-gray-100 px-3 py-3 dark:bg-[#353535] dark:text-white">
          {isOff ? (
            <>
              {originalPrice && (
                <span className="relative shrink-0 md:text-[16px] text-[14px] text-red-500">
                  {formatPrice(Number(originalPrice))} تومان
                  <span className="absolute left-0 top-1/2 h-px w-full rotate-[-8deg] bg-red-500" />
                </span>
              )}
              <p className="text-[#a6a6a6]">|</p>

              <div className="flex items-center gap-2 truncate">
                <span className="md:text-[16px] text-[14px]">
                  {formatPrice(Number(pricePerNight))} ت{" "}
                </span>
                /
                <span className="md:text-[14px] text-[12px] font-normal text-[#a6a6a6] dark:text-natural-300">
                  هر شب
                </span>
              </div>
            </>
          ) : (
            <>
              <span className="text-[16px] text-[#a6a6a6] dark:text-natural-300">
                اجاره ماهیانه:
              </span>
              <div className="flex items-center gap-2">
                <span className="md:text-[16px] text-[14px] font-bold line-clamp-1">
                  {formatPrice(Number(monthlyRent))} ت
                </span>
                /
                <span className="md:text-[14px] text-[12px] font-normal text-[#a6a6a6] dark:text-natural-300">
                  هر شب
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
