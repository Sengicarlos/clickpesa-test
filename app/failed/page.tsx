import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function FailedPage() {
  return (
    <div className="flex h-screen items-center justify-center text-center">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-red-600">Payment Failed ❌</h1>
        <p>Something went wrong with your payment.</p>

        <Link href="/">
          <Button>Try Again</Button>
        </Link>
      </div>
    </div>
  );
}
