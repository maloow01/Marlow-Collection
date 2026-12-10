
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Repeat, ShoppingBag, Sparkles, CalendarDays, MapPin, Tag, Wand2, Rss, LayoutDashboard, Share2 } from 'lucide-react';
import React from 'react';
import Logo from '@/components/shared/Logo';

const features = [
  { href: "/marketplace", title: "Explore Marketplace", icon: ShoppingBag, className: "bg-primary hover:bg-primary/90 text-primary-foreground" },
  { href: "/sell", title: "Self-Service Selling", icon: Tag, className: "bg-secondary hover:bg-secondary/90 text-secondary-foreground" },
  { href: "/trade-in", title: "Trade-In Your Kicks", icon: Repeat, className: "bg-primary hover:bg-primary/90 text-primary-foreground" },
  { href: "/exclusive", title: "View Exclusives", icon: Sparkles, className: "bg-secondary hover:bg-secondary/90 text-secondary-foreground" },
  { href: "/rate-my-kicks", title: "Rate My Kicks", icon: Wand2, className: "bg-primary hover:bg-primary/90 text-primary-foreground" },
  { href: "/blog", title: "Marlow Blog", icon: Rss, className: "bg-secondary hover:bg-secondary/90 text-secondary-foreground" },
  { href: "/dashboard/seller", title: "Seller Dashboard", icon: LayoutDashboard, className: "bg-primary hover:bg-primary/90 text-primary-foreground" },
  { href: "/social-promo", title: "Social Promo Tool", icon: Share2, className: "bg-secondary hover:bg-secondary/90 text-secondary-foreground" },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-150px)] pb-12 space-y-8">
      
      <div className="w-full flex justify-center items-center">
        <Card className="w-full max-w-lg shadow-lg bg-accent text-accent-foreground rounded-full p-6 text-center animate-pulse">
          <CardHeader className="p-0">
            <CardTitle className="text-5xl font-semibold">Grand Opening Soon!</CardTitle>
          </CardHeader>
          <CardContent className="p-0 mt-2">
            <div className="text-lg text-accent-foreground/90 space-y-1">
              <p className="flex items-center justify-center gap-2">
                <MapPin className="h-5 w-5" />
                Kenya, Nairobi, Radisson Blu, Upper Hill
              </p>
              <p className="flex items-center justify-center gap-2">
                <CalendarDays className="h-5 w-5" />
                Date: To be announced
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
         <Logo className="transform scale-[0.56]" />
      </div>
      
      <div className="w-full max-w-5xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-items-center">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link key={feature.href} href={feature.href} passHref>
                <Button className={`w-[220px] h-14 justify-center transition-transform hover:scale-105 rounded-full px-6 py-5 ${feature.className}`}>
                  <Icon className="h-5 w-5 mr-2" />
                  <span className="font-semibold whitespace-nowrap">{feature.title}</span>
                </Button>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  );
}
