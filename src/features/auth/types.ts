import type { LOGIN_ERROR } from "@/features/auth/constants";

export type Credentials = {
  email: string;
  password: string;
};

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

export type ProfileResponse = {
  user_name: string;
  avatar_url: string | null;
};

export type Profile = {
  userName: string;
  avatarUrl: string | null;
};

export type CurrentAccount = {
  profile: Profile | null;
};

export type LoginError = (typeof LOGIN_ERROR)[keyof typeof LOGIN_ERROR];

export type LoginResult =
  | { success: true }
  | { success: false; error: LoginError };

export type Registration = Credentials & {
  userName: string;
};

export type UserNameAvailability = {
  user_name: string;
  available: boolean;
};
