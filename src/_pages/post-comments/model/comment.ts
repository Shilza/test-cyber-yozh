export type CommentInput = {
  name: string;
  body: string;
};

export type Comment = CommentInput & {
  id: number;
  postId: number;
};

export const commentLimits = { name: 100, body: 2000 };
