"use client";

import ProductCard from "@/components/molecules/product-card/ProductCard";
import Button from "@/components/atoms/button/Button";
import { SectionHeading } from "@/components/molecules";
import Link from "next/link";
import { useGetHouses } from "@/hooks/queries/houses/useGetHouses";

const SpecialOffersSection = () => {
  const { data, isLoading, isError } = useGetHouses(
    { page: 1, limit: 100 },
    "SpecialOffersList",
  );

  const houses = data?.houses ?? [];

  const discountedHouses = houses
    .filter((house) => Number(house.discounted_price ?? 0) > 0)
    .slice(0, 4);

  return (
    <section className="flex flex-col gap-10 w-full overflow-hidden px-4 md:px-6">
      <SectionHeading
        title="تخفیفات ویژه برای شروع تابستان"
        subtitle="فرصت رو از دست نده"
        timeLabel="2:25:20"
      />
      {isLoading ? (
        <p className="text-center text-neutral-500">در حال دریافت خانه‌ها...</p>
      ) : isError ? (
        <p className="text-center text-red-500">
          دریافت اطلاعات با خطا مواجه شد.
        </p>
      ) : discountedHouses.length === 0 ? (
        <p className="text-center text-neutral-500">
          در حال حاضر خانه تخفیف‌داری برای نمایش وجود ندارد.
        </p>
      ) : (
        <>
          <div className="mt-4 flex flex-col gap-4 md:grid md:grid-cols-4 md:gap-4">
            {discountedHouses.map((house) => (
              <Link
                key={house.id}
                className="w-full min-w-0"
                href={`/mortgage-rent/${house.id}`}
              >
                <ProductCard
                  slides={
                    Array.isArray(house.photos) && house.photos.length > 0
                      ? house.photos.map((src) => ({
                          src: src || "",
                          alt: house.title || "تصویر ملک",
                        }))
                      : [{ src: "", alt: house.title || "تصویر ملک" }]
                  }
                  title={house.title}
                  address={house.address}
                  rating={Number(house.rate ?? house.rate ?? 0)}
                  bedrooms={Number(house.rooms ?? house.rooms ?? 0)}
                  bathrooms={Number(house.bathrooms ?? 0)}
                  guests={Number(house.capacity ?? house.capacity ?? 0)}
                  parking={Number(house.parking ?? 0)}
                  monthlyRent={String(house.price ?? house.price ?? 0)}
                  pricePerNight={String(
                    house.discounted_price ?? house.price ?? 0,
                  )}
                  originalPrice={String(house.price ?? "")}
                  off={Number(house.discounted_price)}
                />
              </Link>
            ))}
          </div>
          <div className="flex justify-center">
            <Link href={`/mortgage-rent/`}>
              <Button size="lg" variant="outline">
                مشاهده بیشتر
              </Button>
            </Link>
          </div>
        </>
      )}
    </section>
  );
};

export default SpecialOffersSection;
