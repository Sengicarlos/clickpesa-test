import { clickPesaClient } from "./client";
import { env } from "@/lib/env";

let cachedToken: string | null = null;
let tokenExpiry: number | null = null;

export async function getClickPesaToken() {
  const now = Date.now();

  if (cachedToken && tokenExpiry && now < tokenExpiry) {
    return cachedToken;
  }

  // Get new Token
  const res = await clickPesaClient.post("/auth/token/", {
    client_id: env.CLICKPESA_CLIENT_ID,
    api_key: env.CLICKPESA_API_KEY,
  });

  cachedToken = res.data.token;
  tokenExpiry = now + 50 * 60 * 1000; // 50 mins

  return cachedToken;
}
