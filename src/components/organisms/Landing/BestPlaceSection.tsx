"use client";

import ProductCard from "@/components/molecules/product-card/ProductCard";
import Button from "@/components/atoms/button/Button";
import { SectionHeading } from "@/components/molecules";
import Link from "next/link";
import { useGetHouses } from "@/hooks/queries/houses/useGetHouses";

const BestPlaceSection = () => {
  const { data, isLoading, isError } = useGetHouses(
    { page: 1, limit: 100 },
    "LandingHouseList",
  );

  const houses = data?.houses ?? [];

  const bestHouses = houses
    .filter((house) => Number(house.rate ?? 0) >= 3.5)
    .slice(0, 4);

  return (
    <section className="w-full overflow-hidden px-4 md:px-6 flex flex-col gap-10">
      <SectionHeading
        title="همه جا با شما هستیم"
        subtitle="بهترین اقامتگاه ها برای شما"
        timeLabel="2:25:20"
      />
      {isLoading ? (
        <p className="mt-8 text-center text-neutral-500">
          در حال دریافت خانه‌ها...
        </p>
      ) : isError ? (
        <p className="mt-8 text-center text-red-500">
          دریافت اطلاعات با خطا مواجه شد.
        </p>
      ) : bestHouses.length === 0 ? (
        <p className="mt-8 text-center text-neutral-500">
          خانه‌ای با امتیاز ۳.۵ یا بالاتر پیدا نشد.
        </p>
      ) : (
        <>
          <div className="mt-4 flex flex-col gap-4 md:grid md:grid-cols-3 xl:grid-cols-4 md:gap-4">
            {bestHouses.map((house) => (
              <Link key={house.id} href={`/mortgage-rent/${house.id}`}>
                <div key={house.id} className="w-full min-w-0">
                  <ProductCard
                    slides={
                      house.photos
                        ? house.photos.map((src) => ({
                            src,
                            alt: house.title,
                          }))
                        : [{ src: "", alt: house.title }]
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
                    originalPrice={
                      house.discounted_price
                        ? String(house.price ?? "")
                        : undefined
                    }
                    off={
                      house.discounted_price
                        ? Number(house.discounted_price)
                        : undefined
                    }
                  />
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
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

export default BestPlaceSection;
