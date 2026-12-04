"use client";

import Image from "next/image";
import { FC, useState } from "react";
import Button from "@/components/atoms/button/Button";
import { cn } from "@/lib/utils";

interface VillaCardProps {
  image: string;
  title: string;
  count?: number;
  alt?: string;
  className?: string;
  imageClassName?: string;
  onClick?: () => void;
}

const VillaCard: FC<VillaCardProps> = ({
  image,
  title,
  count = 50,
  alt,
  className,
  imageClassName,
  onClick,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      className={cn(
        "group relative isolate w-full aspect-318/285 overflow-hidden rounded-3xl cursor-pointer",
        className,
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={image}
        alt={alt ?? title}
        fill
        sizes="(max-width: 640px) 100vw, 318px"
        className={cn(
          "absolute inset-0 -z-10 size-full object-cover transition-transform duration-300 transform-[scale(1.2)] group-hover:transform-[scale(1)]",
          imageClassName,
        )}
      />
      <div
        className={
          "absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#353535] dark:text-white px-3 py-2.5"
        }
      >
        <span
          className={
            "min-w-0 truncate text-base font-medium text-black text-[18px] dark:text-white"
          }
        >
          {title}
        </span>
        <Button
          size="md"
          variant={isHovered ? "primary" : "outline"}
          hasIcon={false}
          onClick={onClick}
        >
          {isHovered ? "مشاهده" : `${count} مورد`}
        </Button>
      </div>
    </article>
  );
};

export default VillaCard;
