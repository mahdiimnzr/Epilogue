import { IHouseParams, IHouseResponse } from "@/core/types/houses/houses.types";
import clientApi from "@/lib/http/interceptorsClient";

export const getHouses = async (
  params: IHouseParams,
): Promise<IHouseResponse> => {
  const response = await clientApi("/houses", { params: params });
  return response.data;
};

export const getHouseById = async (id: string): Promise<HouseRent> => {
  const response = await clientApi(`/houses/${id}`);
  return response.data;
};
