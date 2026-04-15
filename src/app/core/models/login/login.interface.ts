

export interface LoginSuccess {
  success: boolean;
  message: string;
  data: LoginData;
}

interface LoginData {
  token: string;
  tokenType: string;
  expiresIn: string;
  user: LoginUser;
}

export interface LoginError {
  success: boolean;
  message: string;
  errors: string;
}

export interface LoginUser {
  _id: string;
  name: string;
  username: string;
  email: string;
  photo: string;
  cover: string;
}

export interface LoginApiData {
  email: string;
  password: string;
}

export type LoginResponse = LoginSuccess | LoginError;
