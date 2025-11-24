import crypto from "crypto";
import { env } from "@/lib/env";

export function verifyClickPesaChecksum(rawBody: string, signature: string) {
  const hmac = crypto
    .createHmac("sha256", env.CLICKPESA_WEBHOOK_SECRET)
    .update(rawBody)
    .digest("hex");

  return hmac === signature;
}
