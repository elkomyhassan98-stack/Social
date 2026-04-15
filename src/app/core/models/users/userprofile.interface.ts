

interface Userprofile {
  success: boolean;
  message: string;
  data: Data;
}

interface Data {
  isFollowing: boolean;
  user: User;
}

interface User {
  _id: string;
  sharesCount: number;
  likesCount: number;
  name: string;
  username: string;
  email: string;
  dateOfBirth: string;
  gender: string;
  photo: string;
  cover: string;
  followers: Follower[];
  following: any[];
  createdAt: string;
  followersCount: number;
  followingCount: number;
  bookmarksCount: number;
  id: string;

}

interface Follower {
  _id: string;
  name: string;
  photo: string;
  followersCount: number;
  followingCount: number;
  bookmarksCount: number;
  id: string;
}
