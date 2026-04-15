
export interface Feedpost {
  success: boolean;
  message: string;
  data: Data;
  meta: Meta;
}

interface Meta {
  feedMode: string;
  pagination: Pagination;
}

interface Pagination {
  currentPage: number;
  limit: number;
  total: number;
  numberOfPages: number;
}

interface Data {
  posts: feedPosts[];
}

export interface feedPosts {
  _id: string;
  body: string;
  privacy: string;
  user: User;
  sharedPost: SharedPost;
  likes: any[];
  createdAt: string;
  commentsCount: number;
  topComment: TopComment;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
  bookmarked: boolean;
  image?: string;
}
interface SharedPost {
  _id: string;
  body: string;
  image: string;
  privacy: string;
  user: User;
  sahredPost: null;
  likes: string[];
  craedtedAt: string;
  commentsCounts: string;
  topComment: TopComment;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
}
interface TopComment {
  _id: string;
  content: string;
  commentCreator: User;
  post: string;
  parentComment: null;
  likes: string[];
  createdAt: string;
}

interface User {
  _id: string;
  name: string;
  username: string;
  photo: string;
}
