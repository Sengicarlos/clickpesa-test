import axios from "axios";
import { env } from "@/lib/env";

export const clickPesaClient = axios.create({
  baseURL: env.CLICKPESA_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
