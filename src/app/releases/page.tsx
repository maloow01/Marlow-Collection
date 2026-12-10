
"use client"; // Use client for potential future dynamic features like sorting/filtering

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { ReleaseCalendarEvent } from '@/types';
import { CalendarDays, Tag, DollarSign, Info, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const mockReleaseEvents: ReleaseCalendarEvent[] = [
  {
    id: 'release-1',
    name: 'Air Jordan 4 "Reimagined Bred"',
    brand: 'Nike / Jordan',
    model: 'FV5029-006',
    releaseDate: 'February 17, 2024',
    releaseDateActual: new Date('2024-02-17T09:00:00Z'),
    estimatedPrice: 215,
    imageUrl: 'https://placehold.co/700x500.png',
    dataAiHint: 'jordan sneaker release',
    description: 'The iconic "Bred" colorway returns on the Air Jordan 4, reimagined with premium materials and a slightly updated shape for a vintage feel.',
    source: 'SNKRS App & Select Retailers',
  },
  {
    id: 'release-2',
    name: 'Adidas Yeezy Boost 350 V2 "Steel Grey"',
    brand: 'Adidas',
    model: 'Yeezy Boost 350 V2',
    releaseDate: 'February 29, 2024',
    releaseDateActual: new Date('2024-02-29T10:00:00Z'),
    estimatedPrice: 230,
    imageUrl: 'https://placehold.co/700x500.png',
    dataAiHint: 'adidas yeezy release',
    description: 'A clean, monochrome "Steel Grey" iteration of the popular Yeezy Boost 350 V2, perfect for versatile styling.',
    source: 'Confirmed App & Yeezy Supply',
  },
  {
    id: 'release-3',
    name: 'New Balance 990v6 "Magenta Pop"',
    brand: 'New Balance',
    model: '990v6',
    releaseDate: 'March 5, 2024',
    releaseDateActual: new Date('2024-03-05T10:00:00Z'),
    estimatedPrice: 200,
    imageUrl: 'https://placehold.co/700x500.png',
    dataAiHint: 'newbalance shoe upcoming',
    description: 'The latest 990v6 from New Balance arrives in a striking grey and purple with vibrant magenta accents.',
    source: 'NewBalance.com & Select Boutiques',
  },
  {
    id: 'release-4',
    name: 'Travis Scott x Jordan Jumpman Jack TR "Sail"',
    brand: 'Nike / Jordan',
    model: 'Jumpman Jack TR',
    releaseDate: 'April 30, 2024',
    releaseDateActual: new Date('2024-04-30T09:00:00Z'),
    estimatedPrice: 200,
    imageUrl: 'https://placehold.co/700x500.png',
    dataAiHint: 'travis scott sneaker',
    description: 'The highly anticipated signature shoe from Travis Scott, featuring his signature reverse Swoosh and earthy tones.',
    source: 'SNKRS App (Exclusive Access Likely)',
  },
   {
    id: 'release-5',
    name: 'ASICS GEL-NYC "Ivory/Clay Grey"',
    brand: 'ASICS',
    model: 'GEL-NYC',
    releaseDate: 'March 15, 2024',
    releaseDateActual: new Date('2024-03-15T10:00:00Z'),
    estimatedPrice: 130,
    imageUrl: 'https://placehold.co/700x500.png',
    dataAiHint: 'asics runner fashion',
    description: 'A retro-inspired runner blending elements from various GEL models, in a clean ivory and clay grey color scheme.',
    source: 'ASICS.com & Retail Partners',
  },
];


export default function ReleaseCalendarPage() {
  const [sortedReleases, setSortedReleases] = useState<ReleaseCalendarEvent[]>([]);

  useEffect(() => {
    // Sort by release date, upcoming first
    const upcoming = mockReleaseEvents
      .filter(event => event.releaseDateActual >= new Date())
      .sort((a, b) => a.releaseDateActual.getTime() - b.releaseDateActual.getTime());
    
    const past = mockReleaseEvents
      .filter(event => event.releaseDateActual < new Date())
      .sort((a, b) => b.releaseDateActual.getTime() - a.releaseDateActual.getTime()); // Most recent past first
      
    setSortedReleases([...upcoming, ...past]);
  }, []);
  
  const isUpcoming = (releaseDate: Date) => releaseDate >= new Date();

  return (
    <div className="max-w-5xl mx-auto py-8">
      <header className="text-center mb-12">
        <CalendarDays className="mx-auto h-16 w-16 text-primary mb-4" />
        <h1 className="text-5xl font-headline font-bold text-primary">
          Sneaker Release Calendar
        </h1>
        <p className="text-xl text-muted-foreground mt-2">
          Stay updated on the latest and upcoming sneaker drops.
        </p>
      </header>

      {sortedReleases.length > 0 ? (
        <div className="space-y-10">
          {sortedReleases.map((event) => (
            <Card key={event.id} className={`overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 ${!isUpcoming(event.releaseDateActual) ? 'opacity-70 grayscale-[50%]' : ''}`}>
              <div className="md:flex">
                <div className="md:w-2/5">
                  <div className="aspect-[4/3] relative w-full h-full">
                    <Image
                      src={event.imageUrl}
                      alt={event.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover"
                      data-ai-hint={event.dataAiHint || "sneaker photo"}
                    />
                     {isUpcoming(event.releaseDateActual) && (
                        <Badge variant="default" className="absolute top-3 left-3 bg-primary text-primary-foreground">
                            UPCOMING
                        </Badge>
                    )}
                    {!isUpcoming(event.releaseDateActual) && (
                        <Badge variant="secondary" className="absolute top-3 left-3">
                            RELEASED
                        </Badge>
                    )}
                  </div>
                </div>
                <div className="md:w-3/5 flex flex-col">
                  <CardHeader>
                    <Link href="#" className="hover:underline" onClick={(e) => e.preventDefault()} title="Link to product page (not implemented)">
                      <CardTitle className="text-2xl lg:text-3xl font-headline text-primary">
                        {event.name}
                      </CardTitle>
                    </Link>
                    <CardDescription className="text-md text-muted-foreground">{event.brand} {event.model && `- ${event.model}`}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-3">
                    <div className="flex items-center text-muted-foreground">
                      <CalendarDays className="mr-2 h-5 w-5 text-primary" />
                      <span>{event.releaseDate}</span>
                    </div>
                    {event.estimatedPrice && (
                      <div className="flex items-center text-muted-foreground">
                        <DollarSign className="mr-2 h-5 w-5 text-primary" />
                        <span>Estimated Price: ${event.estimatedPrice}</span>
                      </div>
                    )}
                    {event.source && (
                       <div className="flex items-center text-muted-foreground">
                        <Info className="mr-2 h-5 w-5 text-primary" />
                        <span>Source: {event.source}</span>
                      </div>
                    )}
                    {event.description && (
                      <p className="text-sm text-muted-foreground pt-1">
                        {event.description}
                      </p>
                    )}
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" disabled className="w-full sm:w-auto">
                      <CheckCircle className="mr-2 h-4 w-4" /> Notify Me (Coming Soon)
                    </Button>
                  </CardFooter>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-lg text-muted-foreground">No release events to show currently. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
