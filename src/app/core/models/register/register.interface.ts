export interface RegisterSuccess {
  success: boolean;
  message: string;
  data: RegisterData;
}

export interface RegisterData {
  token: string;
  tokenType: string;
  expiresIn: string;
  user: RegisterUser;
}

interface RegisterUser {
  _id: string;
  name: string;
  username: string;
  email: string;
  photo: string;
  cover: string;
}

interface RegisterError {
  success: boolean;
  message: string;
  errors: string;
}

export interface RegisterApiData {
  name: string;
  username: string;
  email: string;
  dateOfBirth: string;
  gender: string;
  password: string;
  rePassword: string;
}

export type RegisterResponse = RegisterSuccess | RegisterError;
