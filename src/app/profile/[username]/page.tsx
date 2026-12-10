
"use client";

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SneakerCard from '@/components/shared/SneakerCard';
import type { Sneaker, CuratedCollection } from '@/types'; // Added CuratedCollection
import { UserCircle, CheckCircle, ShoppingBag, Heart, List, MessageSquareText, Send, Star, ArrowLeft, Layers, Info } from 'lucide-react'; // Added Layers
import Link from 'next/link';

// Mock data - in a real app, this would come from a backend
const mockUserProfile = {
  username: "sneakerhead123",
  bio: "Lover of all things sneakers. Collector, trader, and enthusiast. Always on the hunt for the next grail!",
  avatarUrl: "https://placehold.co/128x128.png",
  dataAiHintAvatar: "user avatar",
  isMarlowCertified: true,
  overallRating: 4.8,
  totalReviews: 23,
};

const mockOwnedSneakers: Sneaker[] = [
  { id: 'owned-1', name: 'Vintage Runner', brand: 'Classic Kicks', model: 'Run X', size: '10', price: 150, condition: 'used', imageUrl: 'https://placehold.co/600x450.png',dataAiHint: "retro sneaker", description: "My first ever vintage find!" },
  { id: 'owned-2', name: 'Future Tech Trainer', brand: 'Nova Gear', model: 'Synth Max', size: '9', price: 300, condition: 'new', imageUrl: 'https://placehold.co/600x450.png', dataAiHint: "modern shoe", description: "Latest pickup, super comfy." },
  { id: 'owned-3', name: 'Daily Beater', brand: 'Everyday Co', model: 'Standard Issue', size: '10', price: 80, condition: 'used', imageUrl: 'https://placehold.co/600x450.png', dataAiHint: "casual shoe", description: "Reliable for daily wear." },
];

const mockSellingSneakers: Sneaker[] = [
  { id: 'selling-1', name: 'Street King Highs', brand: 'Urban Sole', model: 'Crown Joules', size: '11', price: 220, condition: 'used', imageUrl: 'https://placehold.co/600x450.png', dataAiHint: "streetwear shoe", description: "Great condition, worn twice." },
  { id: 'selling-2', name: 'Limited Collab X', brand: 'HypeBeast', model: 'LX Edition', size: '10.5', price: 550, condition: 'new', imageUrl: 'https://placehold.co/600x450.png', dataAiHint: "limited edition", description: "DSWT, with original box." },
];

const mockWishlistSneakers: Sneaker[] = [
  { id: 'wishlist-1', name: 'Grail Quest 1s', brand: 'Mythic Air', model: 'Legend Low', size: '10.5', price: 750, condition: 'new', imageUrl: 'https://placehold.co/600x450.png', dataAiHint: "rare shoe", description: "One day!" },
  { id: 'wishlist-2', name: 'Comfort Cloud', brand: 'Pillow Walk', model: 'DreamStep', size: '10', price: 90, condition: 'new', imageUrl: 'https://placehold.co/600x450.png', dataAiHint: "comfortable shoe", description: "Need these for everyday." },
];

const mockSellerReviews = [
  { id: 'review-1', reviewerUsername: 'BuyerBob', reviewerAvatar: 'https://placehold.co/40x40.png', dataAiHintAvatar: 'user avatar', rating: 5, comment: "Great seller! Fast shipping and item as described. Would buy from again.", date: "2024-07-15" },
  { id: 'review-2', reviewerUsername: 'CollectorCate', reviewerAvatar: 'https://placehold.co/40x40.png', dataAiHintAvatar: 'user avatar', rating: 4, comment: "Good communication, shoe was in good condition but packaging could be better.", date: "2024-07-10" },
  { id: 'review-3', reviewerUsername: 'NewbieNick', reviewerAvatar: 'https://placehold.co/40x40.png', dataAiHintAvatar: 'user avatar', rating: 5, comment: "Very helpful and friendly seller. Made my first purchase easy!", date: "2024-06-28" },
];

const mockUserCuratedCollections: CuratedCollection[] = [
  { 
    id: 'cc-1', 
    name: "Summer Heat '24", 
    description: "My top picks for rocking this summer. Light, breathable, and stylish.", 
    sneakers: [
      { id: 'owned-2', name: 'Future Tech Trainer', brand: 'Nova Gear', imageUrl: 'https://placehold.co/100x100.png', dataAiHint: 'modern shoe' },
      { id: 'wishlist-2', name: 'Comfort Cloud', brand: 'Pillow Walk', imageUrl: 'https://placehold.co/100x100.png', dataAiHint: 'comfortable shoe' },
      { id: 'random-1', name: 'Sunset Lows', brand: 'Horizon Kicks', imageUrl: 'https://placehold.co/100x100.png', dataAiHint: 'colorful sneaker' },
    ],
    bannerImageUrl: 'https://placehold.co/800x250.png',
    dataAiHintBanner: 'summer vibe sneakers',
  },
  { 
    id: 'cc-2', 
    name: "All-Time Grails", 
    description: "The sneakers I dream about owning one day. Icons only!", 
    sneakers: [
      { id: 'wishlist-1', name: 'Grail Quest 1s', brand: 'Mythic Air', imageUrl: 'https://placehold.co/100x100.png', dataAiHint: 'rare shoe' },
      { id: 'random-2', name: 'Legendary Highs', brand: 'Vaulted Kicks', imageUrl: 'https://placehold.co/100x100.png', dataAiHint: 'classic basketball' },
    ],
    bannerImageUrl: 'https://placehold.co/800x250.png',
    dataAiHintBanner: 'collectible sneakers display',
  },
];


export default function UserProfilePage({ params }: { params: { username: string } }) {
  const username = params.username || mockUserProfile.username; 
  const [likes, setLikes] = useState<Record<string, { count: number; liked: boolean }>>({});

  useEffect(() => {
    const initialLikes = mockUserCuratedCollections.reduce((acc, collection) => {
        acc[collection.id] = {
            count: Math.floor(Math.random() * 250) + 5, // Random initial likes
            liked: false // Initially not liked by the current user
        };
        return acc;
    }, {} as Record<string, { count: number; liked: boolean }>);
    setLikes(initialLikes);
  }, []);

  const handleLikeToggle = (collectionId: string) => {
    setLikes(prevLikes => {
        const currentLikeStatus = prevLikes[collectionId];
        return {
            ...prevLikes,
            [collectionId]: {
                count: currentLikeStatus.liked ? currentLikeStatus.count - 1 : currentLikeStatus.count + 1,
                liked: !currentLikeStatus.liked
            }
        };
    });
  };

  return (
    <div className="max-w-5xl mx-auto py-8">
        <div className="mb-6">
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
            </Link>
          </Button>
        </div>
      <Card className="shadow-lg mb-8">
        <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-6">
          <Avatar className="h-24 w-24 sm:h-32 sm:w-32 border-2 border-primary">
            <AvatarImage src={mockUserProfile.avatarUrl} alt={username} data-ai-hint={mockUserProfile.dataAiHintAvatar} />
            <AvatarFallback><UserCircle className="h-16 w-16" /></AvatarFallback>
          </Avatar>
          <div className="text-center sm:text-left flex-grow">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-2">
                 <h1 className="text-3xl font-headline font-bold text-primary">{username}</h1>
                 <Button variant="outline" size="sm" disabled className="mt-2 sm:mt-0">
                    <Send className="mr-2 h-4 w-4" /> Message {username}
                 </Button>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-4 mb-2">
                {mockUserProfile.isMarlowCertified && (
                <Badge variant="default" className="text-sm bg-primary inline-flex items-center">
                    <CheckCircle className="mr-1.5 h-4 w-4" /> Marlow Certified
                </Badge>
                )}
                <div className="flex items-center text-sm text-muted-foreground">
                    <Star className="h-4 w-4 mr-1 text-yellow-400 fill-current" /> 
                    {mockUserProfile.overallRating.toFixed(1)} ({mockUserProfile.totalReviews} reviews)
                </div>
            </div>
            <p className="text-muted-foreground mt-2 max-w-md">{mockUserProfile.bio}</p>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="collection" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5 mb-6"> {/* Updated grid-cols */}
          <TabsTrigger value="collection"><List className="mr-2 h-4 w-4" />My Collection</TabsTrigger>
          <TabsTrigger value="selling"><ShoppingBag className="mr-2 h-4 w-4" />For Sale</TabsTrigger>
          <TabsTrigger value="wishlist"><Heart className="mr-2 h-4 w-4" />Wishlist</TabsTrigger>
          <TabsTrigger value="curated"><Layers className="mr-2 h-4 w-4" />Curated</TabsTrigger> {/* New Tab */}
          <TabsTrigger value="reviews"><MessageSquareText className="mr-2 h-4 w-4" />Reviews</TabsTrigger>
        </TabsList>

        <TabsContent value="collection">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl text-primary">My Sneaker Collection ({mockOwnedSneakers.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {mockOwnedSneakers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockOwnedSneakers.map(sneaker => <SneakerCard key={sneaker.id} sneaker={sneaker} />)}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-4">This user hasn't added any sneakers to their collection yet.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="selling">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl text-primary">Sneakers For Sale ({mockSellingSneakers.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {mockSellingSneakers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockSellingSneakers.map(sneaker => <SneakerCard key={sneaker.id} sneaker={sneaker} />)}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-4">This user isn't selling any sneakers currently.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="wishlist">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl text-primary">Wishlist ({mockWishlistSneakers.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {mockWishlistSneakers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockWishlistSneakers.map(sneaker => <SneakerCard key={sneaker.id} sneaker={sneaker} />)}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-4">This user's wishlist is empty.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="curated">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl text-primary">Curated Collections ({mockUserCuratedCollections.length})</CardTitle>
              <CardDescription>Special collections curated by {username}.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {mockUserCuratedCollections.length > 0 ? (
                mockUserCuratedCollections.map(collection => (
                  <Card key={collection.id} className="shadow-md overflow-hidden">
                    {collection.bannerImageUrl && (
                      <div className="aspect-[16/5] relative w-full bg-muted">
                        <Image 
                          src={collection.bannerImageUrl} 
                          alt={`${collection.name} banner`} 
                          fill
                          className="object-cover"
                          data-ai-hint={collection.dataAiHintBanner || "collection banner"}
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="font-headline text-lg text-primary">{collection.name}</CardTitle>
                      <CardDescription>{collection.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">Sneakers in this collection:</h4>
                      {collection.sneakers.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                          {collection.sneakers.map(sneaker => (
                            <Link key={sneaker.id} href={`/sneaker/${sneaker.id}`} className="group block">
                              <div className="aspect-square relative rounded-md overflow-hidden border bg-card hover:opacity-80 transition-opacity">
                                <Image 
                                  src={sneaker.imageUrl} 
                                  alt={sneaker.name} 
                                  fill
                                  className="object-cover"
                                  data-ai-hint={sneaker.dataAiHint || "sneaker photo"}
                                />
                              </div>
                              <p className="text-xs font-medium mt-1 truncate group-hover:text-primary">{sneaker.name}</p>
                              <p className="text-xs text-muted-foreground truncate">{sneaker.brand}</p>
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">No sneakers in this collection yet.</p>
                      )}
                    </CardContent>
                    <CardFooter className="flex justify-between items-center bg-muted/20 pt-4 p-4">
                        <Button variant="outline" size="sm" disabled>
                            <Info className="mr-2 h-4 w-4" /> View Details (Soon)
                        </Button>
                         {likes[collection.id] && (
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleLikeToggle(collection.id)}
                                    className="h-8 w-8 rounded-full"
                                    aria-label="Like collection"
                                >
                                    <Heart
                                        className={`h-5 w-5 transition-colors ${
                                            likes[collection.id].liked
                                                ? 'text-destructive fill-destructive'
                                                : 'text-muted-foreground'
                                        }`}
                                    />
                                </Button>
                                <span className="text-sm font-medium text-muted-foreground">
                                    {likes[collection.id].count.toLocaleString()}
                                </span>
                            </div>
                        )}
                    </CardFooter>
                  </Card>
                ))
              ) : (
                <p className="text-muted-foreground text-center py-4">{username} hasn't curated any collections yet.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl text-primary">Seller Reviews ({mockSellerReviews.length})</CardTitle>
              <CardDescription>Feedback from other Marlow Collection members.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {mockSellerReviews.length > 0 ? (
                mockSellerReviews.map(review => (
                  <Card key={review.id} className="shadow-sm bg-muted/30">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-10 w-10 border">
                           <AvatarImage src={review.reviewerAvatar} alt={review.reviewerUsername} data-ai-hint={review.dataAiHintAvatar} />
                           <AvatarFallback>{review.reviewerUsername.substring(0,1)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <p className="font-semibold text-sm text-foreground">{review.reviewerUsername}</p>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-muted-foreground/50'}`} />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">{review.comment}</p>
                          <p className="text-xs text-muted-foreground/80 mt-2">{new Date(review.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <p className="text-muted-foreground text-center py-4">This seller has no reviews yet.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
