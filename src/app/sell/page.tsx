
"use client";

import SellForm from './components/SellForm';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { CheckCircle, CreditCard, ShieldCheck, Speaker, Tag, Upload, DollarSign, Lock, Users2, Edit3, Gift, AlertTriangle, BadgeCheck, Bot } from 'lucide-react';
import Link from 'next/link';

const serviceFees = [
  { range: "100-1,000 KSh", fee: "20 KSh", duration: "per week" },
  { range: "1,000-2,000 KSh", fee: "40 KSh", duration: "per week" },
  { range: "2,000-3,000 KSh", fee: "60 KSh", duration: "per week" },
  { range: "3,000-4,000 KSh", fee: "80 KSh", duration: "per week" },
  { range: "4,000-5,000 KSh", fee: "100 KSh", duration: "per week" },
];

export default function SellPage() {

  // Set document title (alternative for client components)
  if (typeof window !== "undefined") {
    document.title = "Self-Service Selling | Marlow Collection";
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center text-primary">
        Self-Service Selling
      </h1>
      <p className="text-center text-muted-foreground mb-8">
        List your sneakers with ease. Fill out the form below and subscribe to activate your listing and reach a wide audience of enthusiasts.
      </p>
      
      <SellForm />

      <Card className="my-12 shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center"><Gift className="mr-2 h-6 w-6" /> Your Selling Toolkit</CardTitle>
          <CardDescription>Empowering you to sell your sneakers your way (Pro Subscription required after filling details).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-muted-foreground">
          <div>
            <h3 className="font-semibold text-lg mb-2 text-foreground flex items-center"><Edit3 className="mr-2 h-5 w-5 text-primary" /> List Your Sneakers:</h3>
            <ul className="list-disc list-inside pl-4 space-y-1">
              <li>Upload photos of your sneakers.</li>
              <li>Set your own desired price.</li>
              <li>Pay a small subscription fee to keep your listing active (part of Pro plan).</li>
              <li>Benefit from FREE daily/bi-daily social media promotion.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2 text-foreground flex items-center"><Bot className="mr-2 h-5 w-5 text-primary" /> AI-Powered Price Estimator:</h3>
            <p>Get help setting the right price with our intelligent price estimation tool (coming soon!).</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2 text-foreground flex items-center"><ShieldCheck className="mr-2 h-5 w-5 text-primary" /> Secure Sale Option (Optional):</h3>
             <p>For a hassle-free experience, let the Marlow team assist you:</p>
            <ul className="list-disc list-inside pl-4 space-y-1 mt-1">
              <li>Our team meets the buyer on your behalf.</li>
              <li>We handle payment, delivery, and verification.</li>
              <li>An affordable service fee applies for this premium service.</li>
            </ul>
          </div>
           <div>
            <h3 className="font-semibold text-lg mb-2 text-foreground flex items-center"><Speaker className="mr-2 h-5 w-5 text-primary" /> Free Promo Channels (Free with listing):</h3>
            <ul className="list-disc list-inside pl-4 space-y-1 mt-1">
              <li>Instagram Stories (every 2 days)</li>
              <li>WhatsApp Status</li>
              <li>TikTok Stories</li>
            </ul>
          </div>
           <div>
            <h3 className="font-semibold text-lg mb-2 text-foreground flex items-center"><Users2 className="mr-2 h-5 w-5 text-primary" /> Requirements:</h3>
            <ul className="list-disc list-inside pl-4 space-y-1">
              <li>All sellers and buyers must sign up.</li>
              <li>Email and phone number verification is mandatory for all users before transacting.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2 text-foreground flex items-center"><BadgeCheck className="mr-2 h-5 w-5 text-primary" /> “Marlow Certified” Seller:</h3>
            <p>Stand out! Top sellers can earn the “Marlow Certified” badge, building trust and visibility.</p>
          </div>
          <p className="text-sm mt-4 pt-4 border-t border-border">
            <strong>N/B:</strong> All the above promotional benefits are included at no extra cost with the self-service package. Sellers can list their shoes on the website, receive free social media promotion, and have their products mentioned regularly. This helps increase visibility, attract potential buyers, and improve the chances of making a successful sale. Requires a Pro Subscription (redirected after form submission).
          </p>
           <div className="mt-4 p-4 border border-destructive/50 rounded-md bg-destructive/5">
              <h4 className="font-semibold text-destructive-foreground flex items-center"><AlertTriangle className="mr-2 h-5 w-5 text-destructive" /> Important Note on Independent Sales</h4>
              <p className="text-sm text-destructive-foreground/80 mt-2">
                Sellers also have the choice to handle sales themselves by including their preferred payment method in the shoe description. However, if a seller chooses to manage the sale independently and fraud occurs, Marlow Collection will not be held responsible for any losses.
              </p>
            </div>
        </CardContent>
      </Card>
      
      <Card className="mb-12 shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center"><Tag className="mr-2 h-6 w-6" /> Our Listing Subscription Fees (Included in Pro Plan)</CardTitle>
          <CardDescription>Affordable weekly subscriptions to keep your listing active and promoted. These are covered by your Pro subscription.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Shoe Pricing Range (per shoe)</TableHead>
                <TableHead>Equivalent Weekly Listing Fee</TableHead>
                <TableHead>Covered Duration</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {serviceFees.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.range}</TableCell>
                  <TableCell>{item.fee}</TableCell>
                  <TableCell>{item.duration}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4 text-sm text-muted-foreground">
            <p><strong>Delivery Fee:</strong> Delivery fee will depend on the quantity and where the shoe is delivered to. This applies if Marlow Collection handles the delivery as part of the Secure Sale Option or for standard purchases.</p>
          </div>
        </CardContent>
      </Card>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-xl text-primary flex items-center"><CreditCard className="mr-2 h-5 w-5" /> Pro Subscription Payment</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground">
          <p>
            The Marlow Collection Pro subscription, which covers listing fees and provides access to all selling features, can be processed through M-Pesa, MasterCard, or Visa. This subscription ensures that sellers can access all the benefits of listing their sneakers on the platform, including enhanced security, social media promotion, and a seamless selling experience.
          </p>
          <Button asChild className="mt-4">
            <Link href="/subscription">View Subscription Details</Link>
          </Button>
        </CardContent>
      </Card>

    </div>
  );
}
