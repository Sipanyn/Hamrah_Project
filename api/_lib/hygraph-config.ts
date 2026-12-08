import { processEnv } from "./process-env.js";

const FALLBACK_ENDPOINT = "https://ap-south-1.cdn.hygraph.com/content/cmwrwkw8l1m4z06wdyzhoz7uj/master";
const FALLBACK_POSTS_TOKEN = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImdjbXMtbWFpbi1wcm9kdWN0aW9uIn0.eyJ2ZXJzaW9uIjozLCJpYXQiOjE3OTY0NzQzNjcsImF1ZCI6WyJodHRwczovL2FwaS1hcC1zb3V0aC0xLmh5Z3JhcGguY29tL3YyL2Ntd3J3a3c4bDFtNHowNndkeXpob3o3dWovbWFzdGVyIiwibWFuYWdlbWVudC1uZXh0LmdyYXBoY21zLmNvbSJdLCJpc3MiOiJodHRwczovL21hbmFnZW1lbnQtYXAtc291dGgtMS5oeWdyYXBoLmNvbS8iLCJzdWIiOiIxYWI5MGU4Yi02NjYyLTRkYTQtODNmZS1jN2Y0MGZlNWY1ZjQiLCJqdGkiOiJjbXhhZWdkZnQwZTQ5MDdvNjQwMWdnY3MyIn0.FGCWJGj1h5Vl_32zL12FEdVS3Ofebz7W_GRntCaIJHOru6oSMlMgwzeLavumxWh5rzew_zq-gXwjrQ3WPwW2f0vs2hXh9FST1pmPrOVU76C4b35_RhnakvhEB8jwN3hRRHcnYqPBpQftjfas0Gc7UD3s8ZW5YiRKD3Z4nNjJoXKfUH4z5UTu6kWVS_zbfUrsVR0rsetCTsezEbBizLNo0PeY0-bICQOOnhHr1mmHf6u6Qy2oDEG3jx7dYQyMR7Qj12y99bmSl5STv2TUpHZPBGCPXyP6CXvP8IrxGSwzGb6VJraqRrYKE5esCoNrOVQm53X8UtUGxvDSkTsIBuWVwUUoABCvP41_-Kltz6ik_zNlVd6HFN2ZzY2a4miYvPJTOKJEQGjbCD56sPASzcUb0aGFFk4MNFsQvkvaUg-WBQj1nlwWAqu52DvXJ0ll2ifWIntpz6IZHt3cmWKg4MPDDGJEB2KWu7OmVioXoHODJQtqaPYxgDvUY5HLJXH9iiyCn95bezo_iOzss-loj4c_4xI0kjz9eFYGCMYJaWsom2qHnavGAUHHQ6YwHL3OUuhxut1GYBIJXOTJBu4wCKyiQ5mPWy_gw_C3RoPvUeWIfpJO2Fu-tMnl4sLPloyL51QjqRmAbdgTvOArb-Fz5ljKyTKYt6ENi6DQtJDrOuVQzP4";

export type HygraphConfig = {
  endpoint: string;
  postsToken: string | null;
};

export function getHygraphEndpoint(): string {
  const env = processEnv();
  return env?.HYGRAPH_ENDPOINT?.trim().replace(/\/$/, "") || FALLBACK_ENDPOINT;
}

export function getHygraphConfig(): HygraphConfig {
  const endpoint = getHygraphEndpoint();
  const env = processEnv();
  const rawToken = env?.HYGRAPH_POSTS_TOKEN?.trim().replace(/^Bearer\s+/i, "") || FALLBACK_POSTS_TOKEN;
  const postsToken = rawToken ? rawToken : null;
  return { endpoint, postsToken };
}
