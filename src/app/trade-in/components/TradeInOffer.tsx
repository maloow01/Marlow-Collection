
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Tag, Truck } from "lucide-react";

interface TradeInOfferProps {
  estimatedValue: number;
  shoeName: string;
  offerId: string;
}

export default function TradeInOffer({ estimatedValue, shoeName, offerId }: TradeInOfferProps) {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-headline text-xl">Your Trade-In Offer</CardTitle>
          <Tag className="h-6 w-6 text-primary" />
        </div>
        <CardDescription>Offer ID: {offerId}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground">Sneaker</p>
          <p className="font-semibold">{shoeName}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Estimated Value</p>
          <p className="text-2xl font-bold text-primary">${estimatedValue.toFixed(2)}</p>
        </div>
        <div className="text-sm text-muted-foreground">
          <p>This is an estimated value. Our team will verify the condition upon receipt.</p>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row gap-2">
        <Button className="w-full sm:w-auto">
          <CheckCircle className="mr-2 h-4 w-4" /> Accept Offer & Get Shipping Label
        </Button>
        <Button variant="outline" className="w-full sm:w-auto">
          <Truck className="mr-2 h-4 w-4" /> How Shipping Works
        </Button>
      </CardFooter>
    </Card>
  );
}
