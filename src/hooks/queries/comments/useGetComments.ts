import { ICommentParams } from "@/core/types/comments/comments.types";
import { getComments } from "@/services/comments/comments.service";
import { useQuery } from "@tanstack/react-query";

export const useGetComments = (queryKey: string, params: ICommentParams) =>
  useQuery({
    queryKey: [queryKey],
    queryFn: () => getComments(params),
  });
