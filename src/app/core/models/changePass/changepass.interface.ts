
export interface ChangepassPody {
  password: string;
  newPassword: string;
}
export interface passEror {
  success: boolean;
  message: string;
  errors: string;
}

interface changePassSuccess {
  success: boolean;
  message: string;
  data: Data;
}

interface Data {
  token: string;
  tokenType: string;
  expiresIn: string;
}

export type changePassResponse = changePassSuccess | passEror;
