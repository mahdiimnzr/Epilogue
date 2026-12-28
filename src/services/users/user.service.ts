import { IUserPublicProfile } from "@/core/types/users/user.types";
import clientApi from "@/lib/http/interceptorsClient";

export const getPublicProfile = async (userId: string | null) => {
  const response = await clientApi<IUserPublicProfile>(
    `/users/${userId}/public`,
  );
  return response.data;
};
