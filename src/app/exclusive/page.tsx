import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Zap } from 'lucide-react';

export default function ExclusivePage() {
  const exclusiveSneaker = {
    name: 'Marlow "Genesis" Edition',
    brand: 'Marlow Collection',
    model: 'Genesis One',
    size: 'Limited Sizes',
    price: 499.99,
    imageUrl: 'https://placehold.co/800x600.png',
    description: 'The very first exclusive drop from Marlow Collection. Ultra-limited quantities. Crafted with premium materials and unparalleled attention to detail. This is more than a sneaker, it\'s a collector\'s item.',
    features: [
      'Hand-stitched Italian leather',
      'Custom Marlow sole technology',
      'Individually numbered',
      'Comes with a certificate of authenticity'
    ],
    releaseInfo: 'Available for a limited time. First come, first served.',
    dataAiHint: 'luxury sneaker limited edition'
  };

  return (
    <div className="max-w-4xl mx-auto">
      <header className="text-center mb-12">
        <Zap className="mx-auto h-16 w-16 text-primary mb-4" />
        <h1 className="text-5xl font-headline font-bold text-primary">
          Exclusive Drop
        </h1>
        <p className="text-xl text-muted-foreground mt-2">
          {exclusiveSneaker.releaseInfo}
        </p>
      </header>

      <Card className="overflow-hidden shadow-2xl">
        <div className="md:flex">
          <div className="md:w-1/2">
            <div className="aspect-[4/3] relative w-full h-full">
              <Image
                src={exclusiveSneaker.imageUrl}
                alt={exclusiveSneaker.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                data-ai-hint={exclusiveSneaker.dataAiHint}
              />
            </div>
          </div>
          <div className="md:w-1/2 flex flex-col">
            <CardHeader>
              <Badge variant="destructive" className="w-fit mb-2 font-semibold">
                <Zap className="mr-1 h-4 w-4" /> EXTREMELY LIMITED
              </Badge>
              <CardTitle className="text-3xl lg:text-4xl font-headline">
                {exclusiveSneaker.name}
              </CardTitle>
              <CardDescription className="text-lg">
                {exclusiveSneaker.brand} - {exclusiveSneaker.model}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <p className="text-3xl font-bold text-primary">
                ${exclusiveSneaker.price.toFixed(2)}
              </p>
              <p className="text-muted-foreground">
                {exclusiveSneaker.description}
              </p>
              <div>
                <h3 className="font-semibold text-md mb-2">Key Features:</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  {exclusiveSneaker.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
              <p className="text-sm font-medium">Available Sizes: {exclusiveSneaker.size}</p>
            </CardContent>
            <CardFooter>
              <Button size="lg" className="w-full font-semibold text-lg py-6">
                <ShoppingCart className="mr-2 h-5 w-5" /> Secure Your Pair
              </Button>
            </CardFooter>
          </div>
        </div>
      </Card>
    </div>
  );
}
