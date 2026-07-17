export interface Idata {
  name: string ;
  username: string | null;
  email: string;
  dateOfBirth: string;
  gender: string;
  password: string;
  rePassword: string;
}
export interface IsigninData {
  email: string
  password: string
}

export interface IregisterResponse {
  success: boolean
  message: string
  data: Data
}

export interface Data {
  token: string
  tokenType: string
  expiresIn: string
  user: User
}

export interface User {
  _id: string
  name: string
  username: string
  email: string
  photo: string
  cover: string
}
