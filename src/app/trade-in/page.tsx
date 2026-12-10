
"use client";

import TradeInForm from './components/TradeInForm';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Package, ShieldCheck, Tag, Truck, Users, Lock, UploadCloud, CreditCard, RefreshCw, ListChecks, MapPin, Clock } from 'lucide-react';

export default function TradeInPage() {

  if (typeof window !== "undefined") {
    document.title = "Trade-In Your Sneakers | Marlow Collection";
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center text-primary">
        Trade-In Your Sneakers
      </h1>
      <p className="text-center text-muted-foreground mb-8">
        Get a valuation for your used sneakers. Fill out the form below and subscribe to receive your valuation and proceed.
      </p>
      
      <TradeInForm />

      <Separator className="my-12" />

      <Card className="mb-12 shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
            <RefreshCw className="mr-2 h-6 w-6" /> How Our Trade-In Program Works
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Upload Photos:</strong> Submit 6+ clear photos of your used sneakers (front, back, sides, soles, and any notable wear) through our platform.
            </li>
            <li>
              <strong>Get Valuation:</strong> Our team will assess the condition and market value, providing you with a trade-in value estimate within approximately 24 hours.
            </li>
            <li>
              <strong>Apply Credit:</strong> If you accept the offer, the value is applied as store credit, which you can use to upgrade to a new pair from our collection. Simply top up any remaining amount.
            </li>
            <li>
              <strong>Refurbish & Resell:</strong> Traded-in shoes are thoroughly inspected. They are cleaned, professionally refurbished if necessary, and then resold, ensuring quality for the next owner.
            </li>
          </ul>
          <p className="mt-4">
            This process ensures a smooth and hassle-free trade-in experience, allowing customers to upgrade their footwear conveniently.
          </p>
          <p className="font-semibold text-foreground pt-2 border-t border-border">
            A Pro Subscription is required to access the full trade-in service (you'll be redirected after submitting details).
          </p>
        </CardContent>
      </Card>

      <Card className="mb-12 shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
            <ListChecks className="mr-2 h-6 w-6" /> Our Refurbishment Promise
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            Once we receive your traded-in shoes, they undergo a meticulous process to ensure they meet our high standards:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-4">
            <li><strong>Thorough Cleaning:</strong> Every pair is professionally cleaned inside and out.</li>
            <li><strong>Necessary Repairs:</strong> This includes sole or lace replacement if needed, and other minor repairs to restore the shoe's integrity.</li>
            <li><strong>Quality Checks:</strong> Before being listed for resale, shoes pass rigorous quality checks to ensure they are in excellent condition.</li>
          </ul>
          <p className="mt-2">
            If shoes are in good condition and suitable for resale immediately after cleaning, they are listed. If they require more extensive repairs, they are sent to a professional shoe repair service. Once fully refurbished, they are posted back on the website, often at the price of a new pair due to their restored condition.
          </p>
        </CardContent>
      </Card>

      <Card className="mb-12 shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary">Trade-In Example</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            A customer looking to upgrade their sneakers decides to trade in their Jordan 4s, which they have used for two years, for a fresh pair of Air Force 1s priced at KSh 2,800. They upload six photos of their Jordan's on Marlow Collection, set their asking price, and wait for a response within 24 hours.
          </p>
          <p>
            After reviewing the condition of the sneakers, Marlow Collection offers a trade-in value of KSh 1,200. At this point, the customer can either accept the offer or reach out to customer support if they have any concerns.
          </p>
          <p>
            If they choose to proceed, they simply add the Air Force 1s to their cart, and the Jordan 4s are converted into a store voucher. They then top up the remaining amount, complete the purchase, and have their new sneakers delivered—making the trade-in process smooth and hassle-free.
          </p>
        </CardContent>
      </Card>
      
      <Accordion type="single" collapsible className="w-full mb-12">
        <AccordionItem value="item-1">
          <AccordionTrigger className="font-headline text-xl text-primary hover:text-primary/80">
            <Package className="mr-2 h-5 w-5" /> Accepted Shoe Condition
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground space-y-2 pt-2">
            <ul className="list-disc list-inside pl-4">
              <li>Shoes must be in wearable condition (no major tears or sole separations).</li>
              <li>Moderate signs of wear are acceptable, but excessive damage may affect trade-in value.</li>
              <li>Original laces and insoles are preferred.</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger className="font-headline text-xl text-primary hover:text-primary/80">
            <Truck className="mr-2 h-5 w-5" /> Delivery & Pickup / Processing
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground space-y-2 pt-2">
            <ul className="list-disc list-inside pl-4">
              <li>Once the trade-in is approved, customers can choose delivery or select a nearest pick up spot.</li>
              <li>Shipping is available nationwide, with estimated delivery times of 2-5 business days.</li>
              <li>Real-time tracking details are provided once the order is processed and shipped.</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger className="font-headline text-xl text-primary hover:text-primary/80">
           <CheckCircle className="mr-2 h-5 w-5" /> Customer Benefits (with Pro Subscription)
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground space-y-2 pt-2">
            <ul className="list-disc list-inside pl-4">
              <li>Get value for your old sneakers instead of letting them go to waste.</li>
              <li>Trade-ins help reduce the cost of purchasing new sneakers.</li>
              <li>Access to high-quality refurbished items at fair prices.</li>
              <li>A smooth and transparent process with dedicated customer support available.</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div>
        <h2 className="text-3xl font-headline font-semibold mb-6 text-center text-primary">
          Your Trade-In Offers
        </h2>
        <p className="text-center text-muted-foreground">
          After submitting your trade-in details and subscribing, your offers will be available in your account dashboard (feature coming soon).
        </p>
      </div>
    </div>
  );
}
