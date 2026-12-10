
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, DollarSign, Lock, PackageCheck, Rocket, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

// Metadata needs to be exported from server components or at the top level for page files.
// Since this is now a client component, we can't export Metadata directly like this.
// For client components, you would typically set the title using `document.title` in a useEffect hook
// or manage it with a layout if using Next.js 13+ app router with generateMetadata in a parent layout/page.
// For simplicity in this prototype, we'll omit direct metadata export here.
// export const metadata: Metadata = {
//   title: "Marlow Collection Pro Subscription",
//   description: "Unlock exclusive features with Marlow Collection Pro.",
// };

export default function SubscriptionPage() {
  const { toast } = useToast();

  const handleSubscribe = () => {
    toast({
      title: "Subscribed to Pro!",
      description: "You now have access to all exclusive features. (This is a simulation)",
      variant: "default",
    });
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center text-primary">
        <Sparkles className="inline-block mr-3 h-10 w-10 text-primary" />
        Marlow Collection Pro
      </h1>
      <p className="text-center text-muted-foreground mb-10">
        Elevate your sneaker game. Subscribe to unlock exclusive access to our premium selling and trade-in services.
      </p>

      <Card className="shadow-xl border-primary border-2">
        <CardHeader className="text-center bg-primary/10">
          <CardTitle className="font-headline text-3xl text-primary">Become a Pro Member</CardTitle>
          <CardDescription className="text-primary/90">
            Full access to sell, trade, and get the best value for your collection.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          <h3 className="text-xl font-semibold text-foreground mb-4 text-center">What you get:</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start">
              <Rocket className="h-5 w-5 mr-3 mt-1 text-primary shrink-0" />
              <span>
                <strong>Full Self-Service Selling Access:</strong> List your sneakers, set your price, and reach thousands of buyers.
              </span>
            </li>
            <li className="flex items-start">
              <PackageCheck className="h-5 w-5 mr-3 mt-1 text-primary shrink-0" />
              <span>
                <strong>Priority Trade-In Valuations:</strong> Get quick and fair valuations for your sneakers when you trade them in.
              </span>
            </li>
            <li className="flex items-start">
              <DollarSign className="h-5 w-5 mr-3 mt-1 text-primary shrink-0" />
              <span>
                <strong>Secure Selling & Trade-In Options:</strong> Let our team handle the hassle for you.
              </span>
            </li>
             <li className="flex items-start">
              <CheckCircle className="h-5 w-5 mr-3 mt-1 text-primary shrink-0" />
              <span>
                <strong>Free Social Media Promotion:</strong> Get your listings featured on our popular channels.
              </span>
            </li>
          </ul>
          <div className="text-center mt-8">
            <p className="text-3xl font-bold text-primary">
              $9.99 <span className="text-base font-normal text-muted-foreground">/ month</span>
            </p>
            <p className="text-sm text-muted-foreground">(Billed monthly, cancel anytime)</p>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <Button size="lg" className="w-full font-semibold" onClick={handleSubscribe}>
            <Sparkles className="mr-2 h-5 w-5" /> Subscribe to Pro Now
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            By subscribing, you agree to our (simulated) Terms of Service.
          </p>
        </CardFooter>
      </Card>

      <div className="mt-12 text-center">
        <h2 className="text-2xl font-headline font-semibold text-primary mb-4">
          Already a Member?
        </h2>
        <p className="text-muted-foreground mb-4">
          If you're already subscribed, your Pro access is automatically applied.
        </p>
        <Button variant="outline" asChild>
          <Link href="/login">Login to Your Account</Link>
        </Button>
      </div>
    </div>
  );
}
