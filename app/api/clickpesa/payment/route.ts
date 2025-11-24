import { NextRequest } from "next/server";
import { createClickPesaPayment } from "@/lib/clickpesa/payments";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const payment = await createClickPesaPayment({
      amount: body.amount,
      currency: "TZS",
      customer_phone: body.phone,
      reference: "INV-" + Date.now(),
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
      failed_url: `${process.env.NEXT_PUBLIC_APP_URL}/failed`,
    });

    return Response.json(payment);
  } catch (err: any) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
