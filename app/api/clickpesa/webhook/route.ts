import { NextRequest } from "next/server";
import { verifyClickPesaChecksum } from "@/lib/clickpesa/checksum";

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-clickpesa-signature");

  if (!signature) {
    return new Response("Missing signature", { status: 400 });
  }

  const valid = verifyClickPesaChecksum(rawBody, signature);

  if (!valid) {
    return new Response("Invalid signature", { status: 401 });
  }

  const data = JSON.parse(rawBody);

  console.log("Webhook received:", data);

  // TODO: Save to DB (MongoDB or PostgreSQL)
  // TODO: Handle payment statuses

  return new Response("ok");
}

// Prevent Next.js from parsing JSON early
export const config = {
  api: {
    bodyParser: false,
  },
};
