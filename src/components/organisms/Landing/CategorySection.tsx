"use client";

import { SectionHeading } from "@/components/molecules";
import CategoryCard from "@/components/molecules/category-card/CategoryCard";
import { useGetCategories } from "@/hooks/queries/categories/useGetCategories";

const CategorySection = () => {
  const { data, isPending, isError } = useGetCategories({
    page: "1",
    limit: "6",
  });

  return (
    <section className="w-full overflow-hidden">
      <div className="mx-auto flex flex-col gap-10">
        <SectionHeading
          title="هر ملکی بخوای اینجا پیدا میشه"
          subtitle="فقط بگرد و پیدا کن"
        />
        {isPending ? (
          <p className="text-center">در حال دریافت دسته‌بندی‌ها...</p>
        ) : null}
        {isError ? (
          <p className="text-center">دریافت دسته‌بندی‌ها با خطا مواجه شد.</p>
        ) : null}
        {data?.data.length === 0 ? (
          <p className="py-12 text-center text-neutral-500">
            دسته‌بندی‌ای برای نمایش وجود ندارد.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 overflow-x-auto px-4 pb-2 snap-x snap-mandatory scrollbar-none [&::-webkit-scrollbar]:hidden lg:hidden">
              {data?.data.map((category) => (
                <div key={category.id} className=" shrink-0 snap-start">
                  <CategoryCard title={category.name} />
                </div>
              ))}
            </div>
            <div className="hidden grid-cols-6 gap-3 px-15.75 lg:grid">
              {data?.data.map((category) => (
                <CategoryCard key={category.id} title={category.name} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default CategorySection;
