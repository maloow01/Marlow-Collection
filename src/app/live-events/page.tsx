
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { LiveEvent } from '@/types';
import { Clapperboard, Wifi, CalendarClock, CheckCircle, Radio, Users } from 'lucide-react';
import Link from 'next/link';

const mockLiveEvents: LiveEvent[] = [
  {
    id: 'event-1',
    sellerName: 'GrailHunter',
    sellerAvatarUrl: 'https://placehold.co/40x40.png',
    dataAiHintAvatar: 'user avatar grail',
    title: 'Live Cop: Jordan 1 & Dunk Heat!',
    description: 'Selling rare Jordan 1s and hard-to-find Dunks. Showing off condition and taking offers live.',
    startTime: new Date(new Date().getTime() + 5 * 60000), // 5 minutes from now
    status: 'live',
    featuredImageUrl: 'https://placehold.co/700x500.png',
    dataAiHintFeatured: 'jordan 1 dunks collection',
    viewerCount: 152,
  },
  {
    id: 'event-2',
    sellerName: 'VintageKicks',
    sellerAvatarUrl: 'https://placehold.co/40x40.png',
    dataAiHintAvatar: 'user avatar vintage',
    title: '80s & 90s Throwback Session',
    description: 'A deep dive into classic runners and basketball shoes from the 80s and 90s. All for sale!',
    startTime: new Date(new Date().getTime() + 2 * 60 * 60000), // 2 hours from now
    status: 'upcoming',
    featuredImageUrl: 'https://placehold.co/700x500.png',
    dataAiHintFeatured: 'retro sneakers 80s 90s',
  },
  {
    id: 'event-3',
    sellerName: 'YeezySource',
    sellerAvatarUrl: 'https://placehold.co/40x40.png',
    dataAiHintAvatar: 'user avatar yeezy',
    title: 'Yeezy Inventory Cleanout',
    description: 'Selling my entire collection of Yeezy 350s, 500s, and 700s. Great prices.',
    startTime: new Date(new Date().getTime() + 24 * 60 * 60000), // 1 day from now
    status: 'upcoming',
    featuredImageUrl: 'https://placehold.co/700x500.png',
    dataAiHintFeatured: 'adidas yeezy sneakers',
  },
  {
    id: 'event-4',
    sellerName: 'MarlowOfficial',
    sellerAvatarUrl: 'https://placehold.co/40x40.png',
    dataAiHintAvatar: 'marlow collection logo',
    title: 'Refurbished Gems Showcase',
    description: 'Check out the latest batch of expertly refurbished sneakers, restored to pristine condition by the Marlow team.',
    startTime: new Date(new Date().getTime() - 2 * 24 * 60 * 60000), // 2 days ago
    status: 'ended',
    featuredImageUrl: 'https://placehold.co/700x500.png',
    dataAiHintFeatured: 'sneaker refurbishment before after',
  },
];

const EventStatusBadge = ({ status, startTime }: { status: LiveEvent['status'], startTime: Date }) => {
    if (status === 'live') {
        return (
            <Badge variant="destructive" className="absolute top-3 left-3 flex items-center gap-1.5">
                <Radio className="h-4 w-4 animate-pulse" /> LIVE
            </Badge>
        );
    }
    if (status === 'upcoming') {
        return (
            <Badge variant="default" className="absolute top-3 left-3 bg-primary text-primary-foreground flex items-center gap-1.5">
                <CalendarClock className="h-4 w-4" /> UPCOMING
            </Badge>
        );
    }
    return (
        <Badge variant="secondary" className="absolute top-3 left-3 flex items-center gap-1.5">
            <CheckCircle className="h-4 w-4" /> ENDED
        </Badge>
    );
};

export default function LiveEventsPage() {
    const [sortedEvents, setSortedEvents] = useState<LiveEvent[]>([]);

    useEffect(() => {
        const live = mockLiveEvents.filter(e => e.status === 'live');
        const upcoming = mockLiveEvents.filter(e => e.status === 'upcoming').sort((a,b) => a.startTime.getTime() - b.startTime.getTime());
        const ended = mockLiveEvents.filter(e => e.status === 'ended').sort((a,b) => b.startTime.getTime() - a.startTime.getTime());
        setSortedEvents([...live, ...upcoming, ...ended]);
    }, []);

    const formatTime = (date: Date) => {
        const now = new Date();
        const diffInSeconds = (date.getTime() - now.getTime()) / 1000;
        const diffInMinutes = diffInSeconds / 60;
        const diffInHours = diffInMinutes / 60;
        const diffInDays = diffInHours / 24;

        if (diffInMinutes > 0 && diffInMinutes < 60) return `in ${Math.round(diffInMinutes)} minutes`;
        if (diffInHours > 0 && diffInHours < 24) return `in ${Math.round(diffInHours)} hours`;
        if (diffInDays > 0 && diffInDays < 7) return `in ${Math.round(diffInDays)} days`;
        
        return date.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
    }

  return (
    <div className="max-w-5xl mx-auto py-8">
      <header className="text-center mb-12">
        <Clapperboard className="mx-auto h-16 w-16 text-primary mb-4" />
        <h1 className="text-5xl font-headline font-bold text-primary">
          Live Events <span className="text-3xl text-muted-foreground">(Coming Soon)</span>
        </h1>
        <p className="text-xl text-muted-foreground mt-2">
          Join live sessions from sellers to see sneakers up close and snag exclusive deals.
        </p>
      </header>
      
      {sortedEvents.length > 0 ? (
        <div className="space-y-8">
            {sortedEvents.map(event => (
                <Card key={event.id} className={`overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 ${event.status === 'ended' ? 'opacity-60 grayscale' : 'opacity-100'}`}>
                    <div className="md:flex">
                        <div className="md:w-2/5">
                            <div className="aspect-[4/3] relative w-full h-full">
                                <Image
                                    src={event.featuredImageUrl}
                                    alt={event.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 40vw"
                                    className="object-cover"
                                    data-ai-hint={event.dataAiHintFeatured || "featured sneakers"}
                                />
                                <EventStatusBadge status={event.status} startTime={event.startTime} />
                                {event.status === 'live' && event.viewerCount && (
                                    <Badge variant="secondary" className="absolute bottom-3 right-3 flex items-center gap-1.5">
                                        <Users className="h-4 w-4" /> {event.viewerCount}
                                    </Badge>
                                )}
                            </div>
                        </div>
                        <div className="md:w-3/5 flex flex-col">
                            <CardHeader>
                                <div className="flex items-center gap-3 mb-2">
                                    <Avatar className="h-10 w-10 border-2 border-primary">
                                        <AvatarImage src={event.sellerAvatarUrl} alt={event.sellerName} data-ai-hint={event.dataAiHintAvatar} />
                                        <AvatarFallback>{event.sellerName.substring(0,1)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <CardTitle className="text-xl lg:text-2xl font-headline text-primary">{event.title}</CardTitle>
                                        <CardDescription className="text-sm">Hosted by <Link href={`/profile/${event.sellerName}`} className="font-semibold hover:underline">{event.sellerName}</Link></CardDescription>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground pt-1">
                                    {event.description}
                                </p>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <div className="text-sm text-muted-foreground">
                                    {event.status === 'live' && <p className="font-semibold text-destructive">Started now</p>}
                                    {event.status === 'upcoming' && <p className="font-semibold text-primary">Starts: {formatTime(event.startTime)}</p>}
                                    {event.status === 'ended' && <p>Ended on {event.startTime.toLocaleDateString()}</p>}
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full sm:w-auto" disabled={event.status !== 'live'}>
                                    <Wifi className="mr-2 h-4 w-4" /> Join Live Session
                                </Button>
                            </CardFooter>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
        ) : (
        <div className="text-center py-10">
          <p className="text-lg text-muted-foreground">No live events scheduled at the moment. Check back soon!</p>
        </div>
      )}

    </div>
  );
}
