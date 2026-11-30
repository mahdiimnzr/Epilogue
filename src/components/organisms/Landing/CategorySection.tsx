"use client";

import { SectionHeading } from "@/components/molecules";
import CategoryCard from "@/components/molecules/category-card/CategoryCard";
import { useGetCategories } from "@/hooks/queries/categories/useGetCategories";

const CategorySection = () => {
  const { data, isPending, isError } = useGetCategories({
    page: "1",
    limit: "6",
  });

  if (isPending) {
    return (
      <section className="w-full">
        <p className="text-center">در حال دریافت دسته‌بندی‌ها...</p>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="w-full">
        <p className="text-center">دریافت دسته‌بندی‌ها با خطا مواجه شد.</p>
      </section>
    );
  }

  if (data?.data.length === 0) {
    return (
      <section className="w-full">
        <SectionHeading
          title="هر ملکی بخوای اینجا پیدا میشه"
          subtitle="فقط بگرد و پیدا کن"
        />
        <p className="py-12 text-center text-neutral-500">
          دسته‌بندی‌ای برای نمایش وجود ندارد.
        </p>
      </section>
    );
  }

  return (
    <section className="w-full overflow-hidden">
      <div className="mx-auto flex flex-col gap-10">
        <SectionHeading
          title="هر ملکی بخوای اینجا پیدا میشه"
          subtitle="فقط بگرد و پیدا کن"
        />
        <div className="flex gap-3 overflow-x-auto px-4 pb-2 snap-x snap-mandatory scrollbar-none [&::-webkit-scrollbar]:hidden lg:hidden">
          {data?.data.map((category) => (
            <div key={category.id} className="w-50 shrink-0 snap-start">
              <CategoryCard title={category.name} />
            </div>
          ))}
        </div>
        <div className="hidden grid-cols-6 gap-3 px-15.75 lg:grid">
          {data?.data.map((category) => (
            <CategoryCard key={category.id} title={category.name} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
