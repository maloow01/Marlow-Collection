
"use client"; // Required for using hooks like useWishlist

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ConditionIcon from '@/components/shared/ConditionIcon';
import { ShoppingCart, ArrowLeft, MessageSquare, Heart, Star, ThumbsUp, ThumbsDown } from 'lucide-react';
import type { Sneaker, SneakerCondition } from '@/types';
import Link from 'next/link';
import { useWishlist } from '@/hooks/useWishlist';
import { useEffect, useState, type FormEvent } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { allMockSneakers } from '@/data/mock-sneakers';


async function getSneakerDetails(id: string): Promise<Sneaker | null> {
  await new Promise(resolve => setTimeout(resolve, 100)); // Simulate network delay
  return allMockSneakers.find(s => s.id === id) || null;
}

// Mock Review Type and Data
interface Review {
  id: string;
  author: string;
  avatarUrl?: string;
  dataAiHintAvatar?: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  helpfulVotes?: number;
}

const mockReviews: Review[] = [
  { id: 'review1', author: 'SneakerFan22', rating: 5, comment: "Absolutely love these! Comfort and style are top-notch. Arrived in perfect condition.", date: '2024-05-15', helpfulVotes: 12, avatarUrl: 'https://placehold.co/40x40.png', dataAiHintAvatar: 'user avatar' },
  { id: 'review2', author: 'CollectorChris', rating: 4, comment: "Great pair, a must-have for any collection. Slightly tight fit, consider half a size up.", date: '2024-05-10', helpfulVotes: 8, avatarUrl: 'https://placehold.co/40x40.png', dataAiHintAvatar: 'person silhouette' },
  { id: 'review3', author: 'StyleMaven', rating: 5, comment: "Even better in person! The materials feel premium.", date: '2024-04-28', avatarUrl: 'https://placehold.co/40x40.png', dataAiHintAvatar: 'fashion blogger' },
];

export default function SneakerDetailPage({ params }: { params: { id: string } }) {
  const [sneaker, setSneaker] = useState<Sneaker | null>(null);
  const [isLoadingSneaker, setIsLoadingSneaker] = useState(true);
  const { addToWishlist, removeFromWishlist, isInWishlist, isLoaded: isWishlistLoaded } = useWishlist();
  const { toast } = useToast();

  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);


  useEffect(() => {
    async function fetchSneaker() {
      setIsLoadingSneaker(true);
      try {
        const details = await getSneakerDetails(params.id);
        setSneaker(details);
      } catch (error) {
        console.error("Error fetching sneaker details:", error);
        toast({
          title: "Error Loading Sneaker",
          description: "Could not load sneaker details. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoadingSneaker(false);
      }
    }
    fetchSneaker();
  }, [params.id, toast]);

  if (isLoadingSneaker || !isWishlistLoaded) {
    return (
      <div className="text-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading sneaker details...</p>
      </div>
    );
  }

  if (!sneaker) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-headline font-bold mb-4">Sneaker Not Found</h1>
        <p className="text-muted-foreground mb-8">
          Sorry, we couldn&apos;t find the sneaker you&apos;re looking for.
        </p>
        <Button asChild>
          <Link href="/marketplace">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Marketplace
          </Link>
        </Button>
      </div>
    );
  }

  const isWishlisted = isInWishlist(sneaker.id);

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(sneaker.id);
    } else {
      addToWishlist(sneaker);
    }
  };

  const handleReviewSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (reviewRating === 0 || reviewComment.trim() === '') {
        toast({
            title: "Incomplete Review",
            description: "Please select a star rating and write a comment.",
            variant: "destructive",
        });
        return;
    }
    setIsSubmittingReview(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast({
          title: "Review Submitted!",
          description: "Thanks for your feedback. (This is a mock submission)",
      });
      setReviewRating(0);
      setReviewComment('');
    } catch (error) {
      console.error("Error submitting sneaker review:", error);
      toast({
          title: "Review Submission Failed",
          description: "Could not submit your review. Please try again.",
          variant: "destructive",
      });
    } finally {
      setIsSubmittingReview(false);
    }
    // In a real app, you'd add the review to the list or refetch
  };

  return (
    <div className="max-w-5xl mx-auto py-6">
      <div className="mb-6">
        <Button variant="outline" asChild>
          <Link href="/marketplace">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Marketplace
          </Link>
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-12">
        <div className="aspect-[4/3] relative rounded-lg overflow-hidden shadow-lg">
          <Image
            src={sneaker.imageUrl}
            alt={sneaker.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            data-ai-hint={sneaker.dataAiHint}
            priority
          />
           <Badge className="absolute top-4 left-4 capitalize" variant={sneaker.condition === 'new' ? 'default' : 'secondary'}>
            <ConditionIcon condition={sneaker.condition} />
            {sneaker.condition}
          </Badge>
        </div>

        <div className="flex flex-col space-y-6">
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">{sneaker.brand}</p>
            <h1 className="text-4xl lg:text-5xl font-headline font-bold text-primary">{sneaker.name}</h1>
            <p className="text-lg text-muted-foreground">{sneaker.model} - Size {sneaker.size}</p>
          </div>
          
          <p className="text-4xl font-bold">KSh {sneaker.price.toLocaleString()}</p>
          
          <div>
            <h2 className="text-xl font-semibold mb-2 font-headline">Description</h2>
            <p className="text-muted-foreground leading-relaxed">{sneaker.description}</p>
          </div>

          <div className="space-y-3 pt-4 border-t">
            <Button size="lg" className="w-full">
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={handleWishlistToggle}
                disabled={!isWishlistLoaded}
              >
                <Heart className={`mr-2 h-5 w-5 ${isWishlisted ? 'fill-destructive text-destructive' : ''}`} />
                {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </Button>
              <Button variant="outline" size="lg" className="w-full">
                <MessageSquare className="mr-2 h-5 w-5" /> Contact Seller
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <Card className="shadow-lg mb-12">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary">Customer Reviews</CardTitle>
          <CardDescription>See what others think about the {sneaker.name}.</CardDescription>
        </CardHeader>
        <CardContent>
          {mockReviews.length > 0 ? (
            <div className="space-y-6">
              {mockReviews.map(review => (
                <Card key={review.id} className="bg-muted/30 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-10 w-10 border">
                        <AvatarImage src={review.avatarUrl} alt={review.author} data-ai-hint={review.dataAiHintAvatar || "user avatar"} />
                        <AvatarFallback>{review.author.substring(0,1)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <p className="font-semibold text-foreground">{review.author}</p>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-muted-foreground/30'}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{review.comment}</p>
                        <div className="flex justify-between items-center mt-2">
                            <p className="text-xs text-muted-foreground/80">{review.date}</p>
                            {review.helpfulVotes !== undefined && (
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-muted-foreground">{review.helpfulVotes} found this helpful</span>
                                    <Button variant="ghost" size="icon" className="h-6 w-6"><ThumbsUp className="h-3 w-3" /></Button>
                                    <Button variant="ghost" size="icon" className="h-6 w-6"><ThumbsDown className="h-3 w-3" /></Button>
                                </div>
                            )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">No reviews yet for this sneaker.</p>
          )}
        </CardContent>
      </Card>

      {/* Leave a Review Form */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary">Leave a Review</CardTitle>
          <CardDescription>Share your thoughts on the {sneaker.name}.</CardDescription>
        </CardHeader>
        <form onSubmit={handleReviewSubmit}>
            <CardContent className="space-y-4">
            <div>
                <Label className="mb-2 block">Your Rating</Label>
                <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Button 
                        key={star} 
                        type="button" 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => setReviewRating(star)}
                        aria-label={`Rate ${star} out of 5 stars`}
                        className="p-1 h-auto w-auto"
                        disabled={isSubmittingReview}
                    >
                    <Star className={`h-6 w-6 transition-colors ${reviewRating >= star ? 'text-yellow-400 fill-current' : 'text-muted-foreground/30 hover:text-yellow-300'}`} />
                    </Button>
                ))}
                </div>
            </div>
            <div>
                <Label htmlFor="reviewComment">Your Comment</Label>
                <Textarea
                id="reviewComment"
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder={`Tell us about your experience with the ${sneaker.name}...`}
                rows={4}
                required
                disabled={isSubmittingReview}
                />
            </div>
            </CardContent>
            <CardFooter>
            <Button type="submit" disabled={isSubmittingReview}>
                {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
            </Button>
            </CardFooter>
        </form>
      </Card>
    </div>
  );
}
