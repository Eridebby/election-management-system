import { SetupProgress } from "@/types";

// body
export interface IPostLoginBody {
  email: string;
  password: string;
}

// response
export interface IPostLoginResponse {
  message:  string;
  tokens: Tokens;
  full_name: string;
  email: string;
  role: UserRole;
  isDefaultPassword: boolean;
  accessible_modules: AccessibleModule[];
}

export interface AccessibleModule {
  id: number;
  name: string;
}

export interface Tokens {
  access_token: string;
  refresh_token: string;
}

export enum UserRole {
  User = "user",
}

// error
export interface ErrorUnverified {
  detail: string;
  code: "unverified";
  email: string;
  phone_number: string;
  id: string;
}

export interface ErrorIncorrect {
  detail: string;
  code: "authentication_failed";
}

export type IPostLoginError = ErrorIncorrect | ErrorUnverified;
