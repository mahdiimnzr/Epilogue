export type CommentOrderOptions = "ASC" | "DESC";
export type CommentSortsOptions = "created_at" | "updated_at" | "rating";
export type CommentParent = {
  id: string;
  house_id: string;
  title: string;
  caption: string;
  rating: string;
  created_at: string;
  parent_comment_id: null;
};

export interface ICommentParams {
  page?: string;
  limit?: string;
  sort?: CommentSortsOptions | null;
  order?: CommentOrderOptions | null;
  house_id?: number | null;
  user_id?: number | null;
  rating?: number | null;
  parent_comment_id?: number | null;
}

export interface ICommentListResponse {
  comments: {
    id: string;
    house_id: string;
    title: string;
    caption: string;
    rating: string;
    created_at: string;
    parent_comment_id: null;
    user: {
      firstName: string;
      lastName: string;
      profilePicture: string;
    };
    house: {
      id: string;
      title: string;
      address: string;
    };
    parent_comment: CommentParent | null;
  }[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
}

export interface ICreateCommentPayload {
  house_id: number;
  title: string;
  caption: string;
  rating: number;
  parent_comment_id: number | null;
}
