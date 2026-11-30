import {
  ICategoriesParams,
  ICategoriesResponse,
} from "@/core/types/categories/categories.types";
import clientApi from "@/lib/http/interceptorsClient";

export const getCategories = async (params: ICategoriesParams) => {
  const response = await clientApi<ICategoriesResponse>("/categories", {
    params: params,
  });
  return response.data;
};
