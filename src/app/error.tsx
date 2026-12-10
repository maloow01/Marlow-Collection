"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application route error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <AlertTriangle className="h-14 w-14 text-destructive mb-4" />
      <h2 className="text-3xl font-headline font-bold text-primary mb-2">
        Something went wrong
      </h2>
      <p className="text-muted-foreground max-w-md mb-6">
        An unexpected error occurred while loading this page. Please try again.
      </p>
      <Button onClick={() => reset()}>
        <RefreshCcw className="mr-2 h-4 w-4" /> Try again
      </Button>
    </div>
  );
}
