import { getPublicProfile } from "@/services/users/user.service";
import { useQuery } from "@tanstack/react-query";

export const useGetPublicProfile = (userId: string | null) =>
  useQuery({
    queryKey: ["currentUser"],
    queryFn: () => getPublicProfile(userId),
    enabled: !!userId,
  });
