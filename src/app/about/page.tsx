import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Metadata } from "next";
import { Award, Gift, Users, ShoppingBag, BarChart, Droplets, Bot } from "lucide-react";

export const metadata: Metadata = {
  title: "About Marlow Collection",
  description: "Learn more about Marlow Collection's mission to provide a seamless trade-in and selling experience for sneaker enthusiasts.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center text-primary">
        About Marlow Collection
      </h1>
      
      <Card className="shadow-lg mb-8">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary">Our Vision: Marlow Contrivance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            The Marlow Collection website and app provide a seamless trade-in experience for sneaker enthusiasts looking to upgrade their footwear effortlessly. Customers can upload photos of their used shoes, receive a trade-in value within 24 hours, and use store credit to purchase a new pair.
          </p>
          <p>
            Every traded-in shoe undergoes a thorough inspection, cleaning, and, if necessary, professional refurbishment before being resold—ensuring high quality and value for every customer. This platform is designed to make sneaker upgrades affordable, convenient, and hassle-free.
          </p>
          <p>
            This website and app also make it easy and secure for customers to sell their sneakers. Sellers can list their shoes themselves or let our team handle the sale for them. To keep things safe, all users must sign up and verify their email and phone number before buying or selling. Plus, every listed shoe gets free social media promotion for better visibility.
          </p>
          <p>
            If you prefer to sell on your own, you can set your price and handle transactions directly. But if you want a hassle-free experience, our team can take care of everything—including meeting the buyer and handling delivery—for a small fee.
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-lg mb-8">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
            <Award className="mr-2 h-6 w-6" /> More Than Just a Marketplace
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <div className="flex items-start">
            <Gift className="h-5 w-5 mr-3 mt-1 text-primary shrink-0" />
            <p>
              <strong>Loyalty Rewards:</strong> We value our returning buyers and plan to implement a loyalty rewards program to show our appreciation.
            </p>
          </div>
          <div className="flex items-start">
            <Users className="h-5 w-5 mr-3 mt-1 text-primary shrink-0" />
            <p>
              <strong>Influencer Referrals:</strong> We're building a referral system to collaborate with sneaker influencers and grow our community.
            </p>
          </div>
          <div className="flex items-start">
            <ShoppingBag className="h-5 w-5 mr-3 mt-1 text-primary shrink-0" />
            <p>
              <strong>Sourcing New Pairs:</strong> To offer a wider selection, we integrate with dropshipping partners for brand new sneaker releases, complementing our refurbished and pre-owned collections.
            </p>
          </div>
           <div className="flex items-start">
            <Bot className="h-5 w-5 mr-3 mt-1 text-primary shrink-0" />
            <p>
              <strong>AI-Powered Features:</strong> We leverage AI to enhance your experience, including a price estimator to help sellers and fair valuations for trade-ins.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="text-center">
        <h2 className="text-2xl font-headline font-semibold text-primary">
          Trade. Upgrade. Elevate.
        </h2>
      </div>
    </div>
  );
}
