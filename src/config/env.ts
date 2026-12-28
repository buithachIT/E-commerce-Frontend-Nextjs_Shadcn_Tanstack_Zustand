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

/**
 * Server environment variables. Each one is read when it is used, so a build
 * that does not call the backend works without them.
 */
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
