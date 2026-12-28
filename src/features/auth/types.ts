import type { LOGIN_ERROR } from "@/features/auth/constants";

export type Credentials = {
  email: string;
  password: string;
};

/** `metadata` of `POST /shop/signin`. */
export type SignInResponse = {
  account: {
    id: number;
    email: string;
    user_name: string;
    email_verified: boolean;
  };
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
};

export type LoginError = (typeof LOGIN_ERROR)[keyof typeof LOGIN_ERROR];

export type LoginResult =
  | { success: true }
  | { success: false; error: LoginError };
