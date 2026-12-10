
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Medal, Gem, ShieldCheck, TrendingUp, Zap, Star, ArrowLeft } from "lucide-react";
import Link from "next/link";

// Mock data for loyalty program
const loyaltyTiers = [
  { name: "Bronze Kicks", pointsRequired: 0, benefits: ["5% off on next purchase voucher", "Newsletter updates"], icon: <Medal className="h-8 w-8 text-yellow-600" /> },
  { name: "Silver Sole", pointsRequired: 1000, benefits: ["10% off voucher", "Early access to select drops", "Priority support"], icon: <Medal className="h-8 w-8 text-slate-400" /> },
  { name: "Gold Grail", pointsRequired: 5000, benefits: ["15% off voucher", "Exclusive Gold-tier drops", "Dedicated account manager hint", "Free Marlow Cap"], icon: <Medal className="h-8 w-8 text-yellow-400" /> },
  { name: "Marlow Insider", pointsRequired: 15000, benefits: ["20% off voucher on 3 items", "Guaranteed access to ALL exclusives", "Insider event invites", "Personalized styling session"], icon: <Gem className="h-8 w-8 text-purple-500" /> },
];

const currentUser = {
  tier: "Silver Sole",
  points: 1250,
};

export default function LoyaltyPage() {
  return (
    <div className="max-w-4xl mx-auto py-8">
       <div className="mb-6">
        <Button variant="outline" asChild>
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Link>
        </Button>
      </div>
      <header className="text-center mb-12">
        <Gem className="mx-auto h-16 w-16 text-primary mb-4" />
        <h1 className="text-5xl font-headline font-bold text-primary">
          Marlow Loyalty Program
        </h1>
        <p className="text-xl text-muted-foreground mt-2">
          Get rewarded for your passion. The more you engage, the more you gain!
        </p>
      </header>

      <Card className="shadow-lg mb-10">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
            <Star className="mr-2 h-6 w-6 text-yellow-400 fill-current" /> Your Current Status
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-4xl font-bold text-accent">{currentUser.tier}</p>
          <p className="text-2xl text-muted-foreground">{currentUser.points.toLocaleString()} Points</p>
          {(() => {
            const currentTierIndex = loyaltyTiers.findIndex(t => t.name === currentUser.tier);
            const nextTier = loyaltyTiers[currentTierIndex + 1];
            if (nextTier) {
              const pointsToNext = nextTier.pointsRequired - currentUser.points;
              return (
                <p className="mt-2 text-sm text-muted-foreground">
                  {pointsToNext.toLocaleString()} more points to reach {nextTier.name}!
                </p>
              );
            }
            return <p className="mt-2 text-sm text-green-600 font-semibold">You've reached the highest tier!</p>;
          })()}
        </CardContent>
      </Card>

      <Card className="shadow-lg mb-10">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
            <TrendingUp className="mr-2 h-6 w-6" /> How to Earn Points
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-muted-foreground">
          <p><strong className="text-foreground">Purchases:</strong> Earn 1 point for every $1 spent in the marketplace.</p>
          <p><strong className="text-foreground">Successful Sales:</strong> Earn 50 points for each sneaker you successfully sell.</p>
          <p><strong className="text-foreground">Trade-Ins:</strong> Earn points based on the value of your traded-in sneakers (e.g., 1 point per $2 of trade-in value).</p>
          <p><strong className="text-foreground">Listing Quality:</strong> Earn bonus points for high-quality listings (great photos, detailed descriptions).</p>
          <p><strong className="text-foreground">Community Engagement:</strong> (Coming Soon) Participate in discussions, rate products, refer friends.</p>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-3xl font-headline font-bold text-primary mb-6 text-center">Loyalty Tiers & Benefits</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {loyaltyTiers.map((tier) => (
            <Card key={tier.name} className={`shadow-md ${currentUser.tier === tier.name ? 'border-2 border-primary ring-2 ring-primary/50' : 'border-border'}`}>
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                {tier.icon}
                <div>
                  <CardTitle className="font-headline text-xl text-primary">{tier.name}</CardTitle>
                  <CardDescription>{tier.pointsRequired.toLocaleString()} Points Required</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground pl-2">
                  {tier.benefits.map((benefit, index) => (
                    <li key={index}>{benefit}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card className="mt-12 shadow-lg bg-primary/5">
        <CardHeader>
            <CardTitle className="font-headline text-xl text-primary flex items-center">
                <Zap className="mr-2 h-5 w-5"/> Keep Climbing!
            </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
            <p className="text-muted-foreground mb-4">
                The more active you are in the Marlow Collection community, the faster you'll unlock exclusive perks. Start buying, selling, or trading today!
            </p>
            <div className="flex gap-3 justify-center">
                <Button asChild>
                    <Link href="/marketplace">Explore Marketplace</Link>
                </Button>
                <Button variant="secondary" asChild>
                    <Link href="/sell">Sell Your Sneakers</Link>
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
