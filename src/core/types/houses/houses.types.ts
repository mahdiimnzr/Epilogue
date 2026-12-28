export type OrderOptions = "ASC" | "DESC";
export type SortOptions = "last_updated" | "price" | "area" | "created_at";
export type TransactionTypes =
  | "rental"
  | "mortgage"
  | "reservation"
  | "direct purchase";

export interface IHouseParams {
  page?: number;
  limit?: number;
  search?: string;
  order?: OrderOptions;
  sort?: SortOptions;
  propertyType?: string;
  transactionType?: TransactionTypes;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  minRent?: number;
  maxRent?: number;
  minMortgage?: number;
  maxMortgage?: number;
  minArea?: number;
  maxArea?: number;
}

export interface IHouse {
  id: string;
  title: string;
  address: string;
  photos: string[];
  rate: string;
  discounted_price: string;
  price: string;
  tags: string[];
  last_updated: string;
  capacity: number;
  location: {
    lat: number;
    lng: number;
  };
  categories: {
    name: string;
  };
  bathrooms: number;
  parking: number;
  rooms: number;
  yard_type: string;
  num_comments: number;
  discount_id: null;
  transaction_type: string;
  sellerId: string;
  sellerName: string;
  caption: string;
  bookings: number;
  favoriteId: null;
  isFavorite: boolean;
}

export interface IHouseResponse {
  houses: IHouse[];
  totalCount: number;
}
