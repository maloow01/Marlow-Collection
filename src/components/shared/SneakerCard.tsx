
import Image from 'next/image';
import Link from 'next/link';
import type { Sneaker } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ConditionIcon from './ConditionIcon';
import { ArrowRight } from 'lucide-react';

interface SneakerCardProps {
  sneaker: Sneaker;
}

export default function SneakerCard({ sneaker }: SneakerCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
      <CardHeader className="p-0">
        <div className="aspect-[4/3] relative w-full">
          <Image
            src={sneaker.imageUrl}
            alt={sneaker.name}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw"
            className="object-cover"
            data-ai-hint={sneaker.dataAiHint || "sneaker shoe"}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Badge variant="secondary" className="mb-2 capitalize">
          <ConditionIcon condition={sneaker.condition} />
          {sneaker.condition}
        </Badge>
        <CardTitle className="text-lg font-headline mb-1 leading-tight">{sneaker.name}</CardTitle>
        <p className="text-sm text-muted-foreground mb-2">{sneaker.brand} - {sneaker.model}</p>
        <p className="text-xl font-bold text-primary">KSh {sneaker.price.toLocaleString()}</p>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <Button asChild className="w-full" variant="default">
          <Link href={`/sneaker/${sneaker.id}`}>
            View Details <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
