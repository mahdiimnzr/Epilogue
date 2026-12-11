import {
  ICommentListResponse,
  ICommentParams,
} from "@/core/types/comments/comments.types";
import clientApi from "@/lib/http/interceptorsClient";

export const getComments = async (params: ICommentParams) => {
  const response = await clientApi<ICommentListResponse>("/comments", {
    params,
  });
  return response.data;
};
