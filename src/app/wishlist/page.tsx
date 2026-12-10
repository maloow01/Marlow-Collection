
"use client";
import { useWishlist } from '@/hooks/useWishlist';
import SneakerCard from '@/components/shared/SneakerCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { HeartCrack, ShoppingBag, Loader2 } from 'lucide-react';

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, isLoaded } = useWishlist();

  if (!isLoaded) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] py-12">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Loading your wishlist...</p>
      </div>
    );
  }

  if (wishlist.length === 0) {
    return (
      <div className="text-center py-20">
        <HeartCrack className="mx-auto h-24 w-24 text-muted-foreground mb-6" />
        <h1 className="text-4xl font-headline font-bold mb-4 text-primary">
          Your Wishlist is Looking a Bit Empty!
        </h1>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Don't worry, your next favorite pair is just a click away.
          Start exploring the marketplace to find sneakers you'll love.
        </p>
        <Button asChild size="lg">
          <Link href="/marketplace">
            <ShoppingBag className="mr-2 h-5 w-5" /> Discover Sneakers
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-headline font-bold text-primary">
          Your Wishlist
        </h1>
        <p className="text-xl text-muted-foreground mt-2">
          Your saved favorites, all in one place.
        </p>
      </header>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlist.map((sneaker) => (
          <div key={sneaker.id} className="relative group flex flex-col">
            <SneakerCard sneaker={sneaker} />
            <Button
              variant="destructive"
              size="icon"
              className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10 rounded-full h-8 w-8"
              onClick={() => removeFromWishlist(sneaker.id)}
              aria-label="Remove from wishlist"
            >
              <HeartCrack className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
