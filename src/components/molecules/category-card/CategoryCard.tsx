"use client";
import { FC, useState } from "react";
import { cn } from "@/lib/utils";
import type { CategoryCardProps } from "./category-card.types";
import ButtonOnlyIcon from "@/components/atoms/buttonOnlyIcon/buttonOnlyIcon";
import ImageFallback from "../ImageFallBack/ImageFallBack";
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import { IconSvgElement } from "@hugeicons/react";

type CategoryCardProps = {
  title: string;
  alt?: string;
  className?: string;
  imageClassName?: string;
  titleClassName?: string;
  icon?: IconSvgElement;
  onClick?: () => void;
};

const CategoryCard: FC<CategoryCardProps> = ({
  title,
  alt,
  className,
  imageClassName,
  titleClassName,
  onClick,
  icon = ArrowLeft02Icon,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <article
      className={cn(
        "relative isolate w-full aspect-220/290 overflow-hidden rounded-[16px] bg-natural-200 group",
        className,
      )}
      onMouseOver={() => setIsHovered(true)}
      onMouseOut={() => setIsHovered(false)}
    >
      <ImageFallback
        alt={alt ?? title}
        fill
        sizes="(max-width: 640px) 100vw, 220px"
        className={cn(
          "absolute inset-0 -z-10 size-full object-cover transform-[scale(1.2)] group-hover:transform-[scale(1)] transition-all",
          imageClassName,
        )}
      />
      <div
        className={
          "absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-[16px] bg-white dark:bg-[#353535] dark:text-white px-3 py-2.5"
        }
      >
        <span
          className={cn(
            "min-w-0 truncate text-[14px] lg:text-base font-bold text-black dark:text-white",
            titleClassName,
          )}
        >
          {title}
        </span>
        <ButtonOnlyIcon
          size="sm"
          variant={isHovered ? "primary" : "outline"}
          onClick={onClick}
          icon={icon}
          className="lg:size-12 size-8 min-w-8 min-h-8"
        />
      </div>
    </article>
  );
};

export default CategoryCard;
