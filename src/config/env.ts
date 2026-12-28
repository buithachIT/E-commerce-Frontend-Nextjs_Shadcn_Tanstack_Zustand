import "server-only";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. See .env.example.`,
    );
  }
  return value;
}

export const env = {
  get BACKEND_API_URL() {
    return requireEnv("BACKEND_API_URL");
  },
  get BACKEND_API_KEY() {
    return requireEnv("BACKEND_API_KEY");
  },
  get IS_PRODUCTION() {
    return process.env.NODE_ENV === "production";
  },
};
