
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation'; // Import usePathname
import { Button } from '@/components/ui/button';
import { 
  ShoppingBag, LogIn, UserPlus, Info, Gem, Home, Rss, Wand2, Heart, LayoutDashboard, UserCircle,
  Store, Tag, Repeat, Sparkles, Share2, Medal, CalendarRange, Clapperboard // Added Clapperboard
} from 'lucide-react';
import { useWishlist } from '@/hooks/useWishlist';
import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from '@/lib/utils'; // Import cn for conditional classes
import Logo from '@/components/shared/Logo';

export default function Header() {
  const { wishlist, isLoaded: isWishlistLoaded } = useWishlist();
  const mockUsername = "sneakerhead123"; // Placeholder for actual user data
  const pathname = usePathname(); // Get current pathname

  // Helper to determine if a link is active
  const isActive = (href: string, isStartsWith: boolean = false) => {
    if (isStartsWith) {
      return pathname.startsWith(href);
    }
    return pathname === href;
  };

  const activeClasses = 'bg-accent text-accent-foreground';

  return (
    <TooltipProvider delayDuration={100}>
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/50">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Logo className="text-primary transform scale-[0.56] -ml-8" />
             <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/') && activeClasses, 'h-9 w-9')}>
                  <Link href="/" aria-label="Home">
                    <Home className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Home</p>
              </TooltipContent>
            </Tooltip>
          </div>

          <nav className="hidden md:flex gap-x-1 lg:gap-x-1.5 items-center flex-wrap">
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/marketplace') && activeClasses, 'h-9 w-9')}>
                  <Link href="/marketplace" aria-label="Marketplace">
                    <Store className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Marketplace</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/sell') && activeClasses, 'h-9 w-9')}>
                  <Link href="/sell" aria-label="Self-Service Selling">
                    <Tag className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Self-Service Selling</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/trade-in') && activeClasses, 'h-9 w-9')}>
                  <Link href="/trade-in" aria-label="Trade-In">
                    <Repeat className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Trade-In</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/live-events') && activeClasses, 'h-9 w-9')}>
                  <Link href="/live-events" aria-label="Live Events">
                    <Clapperboard className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Live Events (Coming Soon)</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/dashboard/seller') && activeClasses, 'h-9 w-9')}>
                  <Link href="/dashboard/seller" aria-label="Seller Dashboard">
                    <LayoutDashboard className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Seller Dashboard</p>
              </TooltipContent>
            </Tooltip>
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive(`/profile/${mockUsername}`) && activeClasses, 'h-9 w-9')}>
                  <Link href={`/profile/${mockUsername}`} aria-label="My Profile">
                    <UserCircle className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>My Profile</p>
              </TooltipContent>
            </Tooltip>
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/releases') && activeClasses, 'h-9 w-9')}>
                  <Link href="/releases" aria-label="Release Calendar">
                    <CalendarRange className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Release Calendar</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/subscription') && activeClasses, 'h-9 w-9')}>
                  <Link href="/subscription" aria-label="Pro Subscription">
                    <Gem className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Pro Subscription</p>
              </TooltipContent>
            </Tooltip>
             <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/loyalty') && activeClasses, 'h-9 w-9')}>
                  <Link href="/loyalty" aria-label="Loyalty Program">
                    <Medal className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Loyalty Program</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/exclusive') && activeClasses, 'h-9 w-9')}>
                  <Link href="/exclusive" aria-label="Exclusive Drops">
                    <Sparkles className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Exclusive Drops</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/social-promo') && activeClasses, 'h-9 w-9')}>
                  <Link href="/social-promo" aria-label="Social Promo Tool">
                    <Share2 className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Social Promo Tool</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/rate-my-kicks') && activeClasses, 'h-9 w-9')}>
                  <Link href="/rate-my-kicks" aria-label="Rate My Kicks">
                    <Wand2 className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Rate My Kicks</p>
              </TooltipContent>
            </Tooltip>
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/blog', true) && activeClasses, 'h-9 w-9')}>
                  <Link href="/blog" aria-label="Marlow Blog">
                    <Rss className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Marlow Blog</p>
              </TooltipContent>
            </Tooltip>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/wishlist') && activeClasses, "relative", 'h-9 w-9')}>
                  <Link href="/wishlist" aria-label="Wishlist">
                    <Heart className="h-4 w-4" />
                    {isWishlistLoaded && wishlist.length > 0 && (
                      <Badge variant="destructive" className="absolute -top-1 -right-1 h-4 w-4 min-w-fit p-0.5 text-xs flex items-center justify-center rounded-full">
                        {wishlist.length}
                      </Badge>
                    )}
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Wishlist</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className={cn(isActive('/cart') && activeClasses, 'h-9 w-9')}>
                  <Link href="/cart" aria-label="Shopping Cart">
                    <ShoppingBag className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Shopping Cart</p>
              </TooltipContent>
            </Tooltip>
            
            <Tooltip>
              <TooltipTrigger asChild>
                 <Button
                  variant="outline"
                  size="icon"
                  asChild
                  className={cn(
                    "rounded-full ml-1 group relative transition-all duration-300 ease-in-out h-9 w-9",
                    "hover:w-auto hover:px-3", 
                    isActive('/login') && activeClasses
                  )}
                >
                  <Link href="/login" aria-label="Login" className="flex items-center justify-center">
                    <LogIn className="h-4 w-4 shrink-0" />
                    <span className="whitespace-nowrap text-sm opacity-0 w-0 group-hover:ml-2 group-hover:w-auto group-hover:opacity-100 transition-all duration-200 ease-in-out delay-100">
                        Login
                    </span>
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent className="group-hover:opacity-0 transition-opacity duration-100">
                <p>Login</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                 <Button
                  variant="default"
                  size="icon" 
                  asChild
                  className={cn(
                    "rounded-full group relative transition-all duration-300 ease-in-out h-9 w-9",
                    "hover:w-auto hover:px-3",
                    isActive('/signup') && activeClasses
                  )}
                >
                  <Link href="/signup" aria-label="Sign Up" className="flex items-center justify-center">
                    <UserPlus className="h-4 w-4 shrink-0" />
                     <span className="whitespace-nowrap text-sm opacity-0 w-0 group-hover:ml-2 group-hover:w-auto group-hover:opacity-100 transition-all duration-200 ease-in-out delay-100">
                        Sign Up
                    </span>
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent className="group-hover:opacity-0 transition-opacity duration-100">
                <p>Sign Up</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </header>
    </TooltipProvider>
  );
}
