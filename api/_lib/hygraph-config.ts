import { processEnv } from "./process-env.js";

export type HygraphConfig = {
  endpoint: string;
  postsToken: string | null;
};

export function getHygraphEndpoint(): string {
  const env = processEnv();
  const value = env?.HYGRAPH_ENDPOINT?.trim().replace(/\/$/, "") || "";
  if (!value) {
    console.error(
      "HYGRAPH_ENDPOINT is not set. Copy .env.example to .env and fill in your Hygraph endpoint (and tokens).",
    );
  }
  return value;
}

export function getHygraphConfig(): HygraphConfig {
  const endpoint = getHygraphEndpoint();
  const env = processEnv();
  const rawToken = env?.HYGRAPH_POSTS_TOKEN?.trim().replace(/^Bearer\s+/i, "");
  const postsToken = rawToken ? rawToken : null;
  return { endpoint, postsToken };
}
