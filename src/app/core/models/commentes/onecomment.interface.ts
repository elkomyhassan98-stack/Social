
export interface OneComment {
  success: boolean;
  message: string;
  data: Data;
}
export interface Data {
  comment: Comment;
}
export interface Comment {
  _id: string;
  content: string;
  image?: string;
  commentCreator: CommentCreator;
  post: string;
  parentComment: null;
  likes: any[];
  createdAt: string;
  repliesCount: number;
}

export interface CommentCreator {
  _id: string;
  name: string;
  username: string;
  photo: string;
}
