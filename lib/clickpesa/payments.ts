import { clickPesaClient } from "./client";
import { getClickPesaToken } from "./token";

export async function createClickPesaPayment(data: {
  amount: number;
  currency: string;
  customer_phone: string;
  reference: string;
  success_url: string;
  failed_url: string;
}) {
  const token = await getClickPesaToken();

  const res = await clickPesaClient.post(
    "/payments/mobile-money/",
    {
      amount: data.amount,
      currency: data.currency,
      customer_phone: data.customer_phone,
      reference: data.reference,
      success_url: data.success_url,
      failed_url: data.failed_url,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
}
