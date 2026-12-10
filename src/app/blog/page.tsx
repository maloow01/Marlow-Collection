import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import type { BlogPost } from '@/types';
import { ArrowRight, CalendarDays, UserCircle } from 'lucide-react';

const mockBlogPosts: BlogPost[] = [
  {
    slug: 'first-post-hype-culture',
    title: 'The Evolution of Sneaker Hype Culture',
    date: 'August 5, 2024',
    author: 'Marlow Insights',
    snippet: 'Dive into how sneaker hype has transformed over the years, from niche communities to mainstream phenomenon. We explore the key moments and releases that shaped the culture.',
    content: 'Full content for The Evolution of Sneaker Hype Culture...',
    imageUrl: 'https://placehold.co/700x400.png',
    dataAiHint: 'sneaker culture history',
  },
  {
    slug: 'caring-for-your-collection',
    title: 'Top 5 Tips for Caring for Your Sneaker Collection',
    date: 'August 10, 2024',
    author: 'Dr. Sole',
    snippet: 'Keep your grails pristine! Learn essential tips for cleaning, storing, and protecting your valuable sneaker collection from wear and tear.',
    content: 'Full content for Top 5 Tips for Caring for Your Sneaker Collection...',
    imageUrl: 'https://placehold.co/700x400.png',
    dataAiHint: 'sneaker care cleaning',
  },
  {
    slug: 'future-of-sneaker-tech',
    title: 'Sustainable Kicks: The Future of Sneaker Technology',
    date: 'August 15, 2024',
    author: 'Eco Threads',
    snippet: 'Sustainability is revolutionizing the sneaker industry. Discover the innovative materials and manufacturing processes paving the way for a greener future.',
    content: 'Full content for Sustainable Kicks: The Future of Sneaker Technology...',
    imageUrl: 'https://placehold.co/700x400.png',
    dataAiHint: 'sustainable fashion sneakers',
  },
];

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-headline font-bold text-primary">
          Marlow Collection Blog
        </h1>
        <p className="text-xl text-muted-foreground mt-2">
          News, insights, and stories from the world of sneakers.
        </p>
      </header>

      <div className="space-y-10">
        {mockBlogPosts.map((post) => (
          <Card key={post.slug} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            {post.imageUrl && (
              <div className="aspect-[16/9] relative w-full">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  data-ai-hint={post.dataAiHint || "blog post image"}
                />
              </div>
            )}
            <CardHeader>
              <Link href={`/blog/${post.slug}`} className="hover:underline">
                <CardTitle className="text-2xl lg:text-3xl font-headline text-primary">
                  {post.title}
                </CardTitle>
              </Link>
              <CardDescription className="text-sm text-muted-foreground flex items-center gap-4 pt-2">
                <span className="flex items-center"><CalendarDays className="mr-1.5 h-4 w-4" />{post.date}</span>
                <span className="flex items-center"><UserCircle className="mr-1.5 h-4 w-4" />By {post.author}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {post.snippet}
              </p>
              <Button asChild variant="link" className="px-0 text-primary">
                <Link href={`/blog/${post.slug}`}>
                  Read More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
