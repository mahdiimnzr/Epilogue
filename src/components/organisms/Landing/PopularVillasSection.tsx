"use client";

import { useQuery } from "@tanstack/react-query";
import VillaCard from "@/components/molecules/villa-card/VillaCard";
import Button from "@/components/atoms/button/Button";
import villa2Image from "@/app/assets/Image/Villa2.png";
import { SectionHeading } from "@/components/molecules";
import { getLocationsAction } from "@/app/actions/admin/location.actions";

const PopularVillasSection = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["popular-locations"],
    queryFn: () => getLocationsAction({ page: 1, limit: 5 }),
  });

  return (
    <section className="flex flex-col gap-10 w-full overflow-hidden px-4 md:px-15">
      <SectionHeading
        title="اجاره ویلا در محبوب‌ترین مقاصد ایران"
        subtitle="ویلاها را با ما انتخاب کنید"
      />
      {isError && (
        <p className="text-center text-sm text-red-500">
          {error instanceof Error
            ? error.message
            : "خطا در دریافت اطلاعات مقاصد."}
        </p>
      )}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-5 lg:grid-cols-4 sm:grid-cols-2 md:grid-cols-3">
        {isLoading
          ? Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="h-64 w-full animate-pulse rounded-xl bg-neutral-200"
              />
            ))
          : data?.data.map((location) => (
              <div key={location.id} className="w-full min-w-0">
                <VillaCard
                  image={villa2Image.src}
                  title={`اجاره ویلا در ${location.areaName}`}
                  count={50}
                />
              </div>
            ))}
      </div>
      <div className="flex justify-center">
        <Button size="lg" variant="outline">
          مشاهده بیشتر
        </Button>
      </div>
    </section>
  );
};

export default PopularVillasSection;
