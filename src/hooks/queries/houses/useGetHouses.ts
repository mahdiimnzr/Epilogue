import { IHouseParams } from "@/core/types/houses/houses.types";
import { getHouses } from "@/services/houses/house.service";
import { useQuery } from "@tanstack/react-query";

export const useGetHouses = (params: IHouseParams, queryKey: string) =>
  useQuery({
    queryKey: [queryKey],
    queryFn: () => getHouses(params),
  });
