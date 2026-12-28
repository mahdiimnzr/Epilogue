export type CategoryOrders = "ASC" | "DESC";

export interface ICategoriesParams {
  page: string;
  limit: string;
  sort?: string | null;
  order?: CategoryOrders | null;
  name?: string | null;
}

export type Category = {
  id: string;
  name: string;
};

export interface ICategoriesResponse {
  data: Category[];
  totalCount: number;
}
