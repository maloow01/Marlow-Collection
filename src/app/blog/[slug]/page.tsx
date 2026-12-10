import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import type { BlogPost } from '@/types';
import { ArrowLeft, CalendarDays, UserCircle } from 'lucide-react';

// In a real app, you'd fetch this data from a CMS or database
const mockBlogPosts: BlogPost[] = [
   {
    slug: 'first-post-hype-culture',
    title: 'The Evolution of Sneaker Hype Culture',
    date: 'August 5, 2024',
    author: 'Marlow Insights',
    snippet: 'Dive into how sneaker hype has transformed over the years, from niche communities to mainstream phenomenon. We explore the key moments and releases that shaped the culture.',
    content: `
<p>The phenomenon of "sneaker hype" is a fascinating intersection of fashion, culture, marketing, and economics. What started as enthusiasm within niche communities has exploded into a global mainstream obsession, driving a multi-billion dollar resale market and dictating trends far beyond footwear.</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">Early Days: Basketball and Subcultures</h2>
<p>In the 1980s, the launch of Nike's Air Jordan line, fronted by basketball superstar Michael Jordan, marked a pivotal moment. These weren't just athletic shoes; they were status symbols. Simultaneously, hip-hop culture embraced brands like Adidas with their tracksuits and shell-toe sneakers, cementing footwear as a key element of identity.</p>
<p>Limited releases and regional exclusives in these early days planted the seeds of scarcity that would later fuel intense hype.</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">The Rise of Collectibles and Internet Communities</h2>
<p>The late 1990s and early 2000s saw the internet democratize information. Online forums and early sneaker blogs allowed enthusiasts to connect globally, share information about rare finds, and build a collective knowledge base. Sneakers started being treated more like collectibles, with values appreciating based on rarity, condition, and cultural significance.</p>
<p>Collaborations between sneaker brands and artists, boutiques, or designers began to emerge, creating highly sought-after limited editions. Nike SB Dunks, for example, became legendary for their creative colorways and limited production runs, often leading to long queues and campouts outside skate shops.</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">Social Media and Influencer Era</h2>
<p>The advent of social media platforms like Instagram and YouTube poured gasoline on the fire. Influencers showcasing their latest cops, unboxings, and on-feet looks created unprecedented visibility and desire. Brands leveraged this by seeding products to key personalities, further amplifying the hype.</p>
<p>Raffle systems, often criticized, became commonplace for high-demand releases, highlighting the manufactured scarcity that now defines much of the market. The resale market, powered by platforms like StockX and GOAT, professionalized, turning sneaker flipping into a viable (though often controversial) business for many.</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">The Current Landscape and Beyond</h2>
<p>Today, sneaker hype is a complex beast. While collaborations and limited editions continue to drive intense demand, there's also a growing conversation around sustainability, brand ethics, and the accessibility of products. Some argue that the relentless cycle of hype has diminished the joy of genuine collecting for some, while others thrive on the thrill of the chase.</p>
<p>What's next? We might see a greater emphasis on digital sneakers and NFTs, more focus on sustainable production, or perhaps a return to more community-focused, less commercially driven forms of appreciation. One thing is certain: sneakers will continue to be more than just something you wear on your feet; they are a canvas for storytelling, identity, and cultural expression.</p>
`,
    imageUrl: 'https://placehold.co/1200x600.png',
    dataAiHint: 'sneaker culture community',
  },
  {
    slug: 'caring-for-your-collection',
    title: 'Top 5 Tips for Caring for Your Sneaker Collection',
    date: 'August 10, 2024',
    author: 'Dr. Sole',
    snippet: 'Keep your grails pristine! Learn essential tips for cleaning, storing, and protecting your valuable sneaker collection from wear and tear.',
    content: `
<p>Your sneaker collection is more than just shoes; it's an investment, a passion, and a reflection of your style. Keeping your kicks in top condition not only maintains their value but also ensures they look great every time you rock them. Here are five essential tips for caring for your sneaker collection:</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">1. Clean Regularly and Properly</h2>
<p>Don't let dirt and grime build up. After each wear, give your sneakers a quick wipe-down. For deeper cleans, use appropriate cleaning solutions and brushes for different materials (e.g., soft brush for suede/nubuck, medium brush for leather/midsoles). Avoid harsh chemicals and never put your sneakers in the washing machine, as this can damage materials and adhesives.</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">2. Store Them Smartly</h2>
<p>Proper storage is crucial. Keep your sneakers away from direct sunlight, which can cause fading and material degradation. Avoid humid areas, as moisture can lead to mold and yellowing. Clear, stackable sneaker boxes are a popular choice as they offer protection and visibility. Alternatively, use shoe trees to help maintain shape and absorb moisture for leather sneakers.</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">3. Protect Before You Wear</h2>
<p>Prevention is key. Before wearing new sneakers, especially those made of delicate materials like suede or canvas, apply a quality sneaker protector spray. This creates a barrier against water and stains, making them easier to clean later. Reapply protector spray periodically.</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">4. Rotate Your Kicks</h2>
<p>Avoid wearing the same pair every day. Giving your sneakers a rest allows them to air out and recover their shape. Rotation also helps distribute wear and tear across your collection, extending the lifespan of each pair.</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">5. Handle with Care</h2>
<p>Be mindful when putting on and taking off your sneakers. Untie your laces fully to avoid stressing the heel counter and eyelets. For high-tops, use a shoe horn if necessary. When handling, try to avoid touching delicate materials with oily or dirty hands.</p>
<p class="mt-4">By following these simple tips, you can ensure your sneaker collection stays looking fresh and valuable for years to come. Happy collecting!</p>
`,
    imageUrl: 'https://placehold.co/1200x600.png',
    dataAiHint: 'sneaker maintenance storage',
  },
    {
    slug: 'future-of-sneaker-tech',
    title: 'Sustainable Kicks: The Future of Sneaker Technology',
    date: 'August 15, 2024',
    author: 'Eco Threads',
    snippet: 'Sustainability is revolutionizing the sneaker industry. Discover the innovative materials and manufacturing processes paving the way for a greener future.',
    content: `
<p>The sneaker industry, long criticized for its environmental impact, is undergoing a significant transformation. Sustainability is no longer a niche concern but a driving force behind innovation in materials, design, and manufacturing. Let's explore some key trends shaping the future of eco-conscious sneaker technology.</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">1. Recycled Materials</h2>
<p>One of the most prominent trends is the use of recycled materials. Brands are increasingly incorporating recycled plastics (like PET from water bottles) into uppers, laces, and even soles. Recycled rubber, polyester, and cotton are also common. This reduces reliance on virgin resources and diverts waste from landfills.</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">2. Bio-Based and Plant-Derived Materials</h2>
<p>Innovations in material science are leading to exciting plant-based alternatives to traditional leather and synthetics. We're seeing sneakers made from:
<ul class="list-disc pl-6 space-y-1 my-2">
  <li><strong>Pineapple leaf fiber (Piñatex):</strong> A durable, leather-like material.</li>
  <li><strong>Mushroom leather (Mylo):</strong> Grown from mycelium, offering a soft and sustainable option.</li>
  <li><strong>Corn-based polymers:</strong> Used for midsoles and uppers.</li>
  <li><strong>Algae-based foams:</strong> For cushioning, helping to clean waterways in the process.</li>
  <li><strong>Hemp and organic cotton:</strong> Natural fibers that require less water and pesticides.</li>
</ul>
</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">3. Innovative Manufacturing Processes</h2>
<p>Beyond materials, companies are rethinking how sneakers are made:
<ul class="list-disc pl-6 space-y-1 my-2">
  <li><strong>3D Knitting and Weaving:</strong> Technologies like Nike's Flyknit and Adidas' Primeknit reduce material waste by creating uppers with precise amounts of yarn, eliminating the need for cutting and stitching multiple pieces.</li>
  <li><strong>Waterless Dyeing:</strong> Traditional dyeing processes are water-intensive and can pollute. New techniques use CO2 or other methods to dye textiles with significantly less water.</li>
  <li><strong>Reduced Chemical Use:</strong> A push towards eliminating harmful solvents and adhesives in favor of water-based or bio-based alternatives.</li>
  <li><strong>Modular Design & Repairability:</strong> Some brands are exploring designs that make sneakers easier to disassemble and repair, extending their lifespan and facilitating recycling of components.</li>
</ul>
</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">4. Circularity and End-of-Life Solutions</h2>
<p>The concept of a circular economy is gaining traction. This involves designing products for longevity, repair, and eventually, recycling or composting. Brands are launching take-back programs where consumers can return old shoes to be recycled into new products or materials.</p>
<h2 class="text-2xl font-semibold mt-6 mb-3 text-primary">Challenges and the Road Ahead</h2>
<p>While progress is being made, challenges remain. Scaling sustainable materials and processes to meet mass-market demand, ensuring durability and performance, and educating consumers are all crucial hurdles. However, the commitment from major brands and the growing consumer demand for eco-friendly options suggest that the future of sneaker technology will be significantly greener.</p>
<p class="mt-4">As consumers, we can contribute by supporting brands that prioritize sustainability, caring for our sneakers to extend their life, and properly disposing of them at their end-of-life. Together, we can walk towards a more sustainable future, one step at a time.</p>
`,
    imageUrl: 'https://placehold.co/1200x600.png',
    dataAiHint: 'eco friendly shoes material innovation',
  },
];

async function getPostData(slug: string): Promise<BlogPost | undefined> {
  return mockBlogPosts.find(post => post.slug === slug);
}

export async function generateStaticParams() {
  return mockBlogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostData(params.slug);

  if (!post) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-headline font-bold mb-4">Post Not Found</h1>
        <p className="text-muted-foreground mb-8">
          Sorry, we couldn&apos;t find the blog post you&apos;re looking for.
        </p>
        <Button asChild>
          <Link href="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto py-8">
      <div className="mb-8">
        <Button variant="outline" asChild>
          <Link href="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to All Posts
          </Link>
        </Button>
      </div>

      <header className="mb-8">
        <h1 className="text-4xl lg:text-5xl font-headline font-bold text-primary mb-4">
          {post.title}
        </h1>
        <div className="text-sm text-muted-foreground flex items-center gap-4">
          <span className="flex items-center"><CalendarDays className="mr-1.5 h-4 w-4" />{post.date}</span>
          <span className="flex items-center"><UserCircle className="mr-1.5 h-4 w-4" />By {post.author}</span>
        </div>
      </header>

      {post.imageUrl && (
        <div className="aspect-[16/9] relative w-full rounded-lg overflow-hidden shadow-lg mb-8">
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            sizes="80vw"
            className="object-cover"
            data-ai-hint={post.dataAiHint || "blog detail image"}
          />
        </div>
      )}

      <div 
        className="prose prose-lg dark:prose-invert max-w-none text-foreground prose-headings:text-primary prose-h2:text-2xl prose-h2:font-semibold prose-h2:mt-6 prose-h2:mb-3 prose-p:mb-4 prose-ul:list-disc prose-ul:pl-6 prose-ul:space-y-1 prose-ul:my-2"
        dangerouslySetInnerHTML={{ __html: post.content }} 
      />

      <footer className="mt-12 pt-8 border-t">
        <p className="text-center text-muted-foreground">
          Thanks for reading! Check out more posts on the <Link href="/blog" className="text-primary hover:underline">Marlow Collection Blog</Link>.
        </p>
      </footer>
    </article>
  );
}
