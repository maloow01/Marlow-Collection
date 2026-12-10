
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, ArrowLeft } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ | Marlow Collection",
  description: "Find answers to frequently asked questions about selling, buying, and trading sneakers on Marlow Collection.",
};

export default function FaqPage() {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-6">
        <Button variant="outline" asChild>
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Link>
        </Button>
      </div>

      <header className="text-center mb-12">
        <HelpCircle className="mx-auto h-16 w-16 text-primary mb-4" />
        <h1 className="text-5xl font-headline font-bold text-primary">
          Frequently Asked Questions
        </h1>
        <p className="text-xl text-muted-foreground mt-2">
          Find answers to your questions below.
        </p>
      </header>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-xl text-primary">General Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What is Marlow Collection?</AccordionTrigger>
              <AccordionContent>
                Marlow Collection is a platform for sneaker enthusiasts to buy, sell, and trade new and pre-owned sneakers. We offer self-service selling, a trade-in program, AI-powered tools, and a marketplace full of curated kicks.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Do I need an account to use the site?</AccordionTrigger>
              <AccordionContent>
                You can browse the marketplace without an account. However, to buy, sell, trade-in, use the AI tools, or create a wishlist, you must create a free account and verify your email and phone number. This ensures a secure environment for all users.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Is my personal information secure?</AccordionTrigger>
              <AccordionContent>
                Yes, we take security very seriously. All user data is handled with strict confidentiality. Transactions are processed securely, and we require verification to prevent fraud and create a trusted community.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      <Card className="shadow-lg mt-8">
        <CardHeader>
          <CardTitle className="font-headline text-xl text-primary">Selling & Trade-In</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>How do I sell my sneakers?</AccordionTrigger>
              <AccordionContent>
                To sell, you must have a Marlow Collection Pro subscription ($9.99/month). Once subscribed, you can go to the "Self-Service Selling" page, fill out your sneaker's details, upload photos, and set your price. Your listing will then be active in the marketplace and promoted on our social channels.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>What are the fees for selling?</AccordionTrigger>
              <AccordionContent>
                The Pro Subscription covers all listing fees. If you opt for our "Secure Sale Option" where our team handles the delivery and payment, a small service fee will apply. Standard payment processing fees may also apply depending on the method.
              </AccordionContent>
            </AccordionItem>
             <AccordionItem value="item-3">
              <AccordionTrigger>How does the Trade-In program work?</AccordionTrigger>
              <AccordionContent>
                The Trade-In program also requires a Pro Subscription. You submit photos and a description of your sneakers, and our team provides a valuation within 24 hours. If you accept, you get that value as store credit to use towards any other sneaker in our marketplace.
              </AccordionContent>
            </AccordionItem>
             <AccordionItem value="item-4">
              <AccordionTrigger>What happens to shoes after they are traded in?</AccordionTrigger>
              <AccordionContent>
                Every traded-in pair goes through a thorough inspection. We clean them, make any necessary professional repairs (like lace or sole replacements), and then list them for resale on the platform, ensuring they are in great condition for the next owner.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
      
       <Card className="shadow-lg mt-8">
        <CardHeader>
          <CardTitle className="font-headline text-xl text-primary">Buying</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What payment methods do you accept?</AccordionTrigger>
              <AccordionContent>
                We support various payment methods, including M-Pesa, MasterCard, and Visa for both purchases and subscription payments.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>How is shipping handled?</AccordionTrigger>
              <AccordionContent>
                Sellers can handle shipping directly, or buyers can choose Marlow Collection's secure shipping. For direct sales, shipping terms are arranged with the seller. For items sold or shipped through Marlow, we provide tracked shipping. Delivery fees depend on location and quantity.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

    </div>
  );
}
