import { ICategoriesParams } from "@/core/types/categories/categories.types";
import { getCategories } from "@/services/categories/category.service";
import { useQuery } from "@tanstack/react-query";

export const useGetCategories = (params: ICategoriesParams) =>
  useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(params),
  });
