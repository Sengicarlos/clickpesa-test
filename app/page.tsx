import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">ClickPesa Payment Test</h1>
        <p className="text-muted-foreground">
          Make a test payment using ClickPesa API.
        </p>

        <Link href="/checkout">
          <Button size="lg">Make a Payment</Button>
        </Link>
      </div>
    </div>
  );
}
