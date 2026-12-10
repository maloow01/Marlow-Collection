import SocialPromoForm from './components/SocialPromoForm';

export default function SocialPromoPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center text-primary">
        Generate Social Media Promotion
      </h1>
      <p className="text-center text-muted-foreground mb-8">
        Upload a photo and details about your sneaker to get AI-powered social media copy and hashtags.
      </p>
      <SocialPromoForm />
    </div>
  );
}
