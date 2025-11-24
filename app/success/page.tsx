import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="flex h-screen items-center justify-center text-center">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-green-600">Payment Successful 🎉</h1>
        <p>Your payment has been processed successfully.</p>

        <Link href="/">
          <Button>Back Home</Button>
        </Link>
      </div>
    </div>
  );
}
