import { getClickPesaToken } from "@/lib/clickpesa/token";

export async function GET() {
  try {
    const token = await getClickPesaToken();
    return Response.json({ token });
  } catch (err: any) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
