import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function CartPage() {
  return (
    <div className="text-center py-20">
      <ShoppingCart className="mx-auto h-24 w-24 text-muted-foreground mb-6" />
      <h1 className="text-3xl font-headline font-bold mb-4 text-primary">
        Your Cart is Empty
      </h1>
      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        Looks like you haven&apos;t added any grails to your cart yet.
        Start exploring the marketplace to find your next pair!
      </p>
      <Button asChild size="lg">
        <Link href="/">
          Explore Marketplace
        </Link>
      </Button>
    </div>
  );
}
