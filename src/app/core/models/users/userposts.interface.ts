
export interface Userposts {
  success: boolean;
  message: string;
  data: Data;
  meta: Meta;
}

interface Meta {
  pagination: Pagination;
}

interface Pagination {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  total: number;
}

interface Data {
  posts: Post[];
}

export interface Post {
  _id: string;
  body: string;
  privacy: string;
  user: User;
  sharedPost: SharedPost | null;
  likes: any[];
  createdAt: string;
  commentsCount: number;
  topComment: TopComment | null;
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
  sharedPost: null;
  likes: string[];
  createdAt: string;
  commentsCounts: string;
  topComment: null;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;

}

interface User {
  _id: string;
  name: string;
  username: string;
  photo: string;
}
