
"use client";

import { useState, type FormEvent, useRef } from 'react';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { UploadCloud, Wand2, Loader2, Star, Sparkles, FileText, MessageSquare } from 'lucide-react';
import { rateMyKicks, type RateMyKicksInput, type RateMyKicksOutput } from '@/ai/flows/rate-my-kicks-flow';

export default function RateMyKicksPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const [photoDataUri, setPhotoDataUri] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [ratingResult, setRatingResult] = useState<RateMyKicksOutput | null>(null);
  const [ratingError, setRatingError] = useState<string | null>(null);

  const formRef = useRef<HTMLFormElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoDataUri(reader.result as string);
      };
      reader.onerror = () => {
        console.error("Error reading sneaker photo file:", reader.error);
        toast({ title: "File Read Error", description: "Could not read the selected image file.", variant: "destructive" });
        setFileName('');
        setPhotoDataUri(null);
      };
      reader.readAsDataURL(file);
    } else {
      setFileName('');
      setPhotoDataUri(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!photoDataUri) {
      toast({ title: "Photo Required", description: "Please upload a photo of your sneaker to get it rated.", variant: "destructive" });
      return;
    }

    const currentForm = formRef.current;
    if (!currentForm) {
      console.error("Error rating kicks: form reference is unavailable.");
      return;
    }

    setIsSubmitting(true);
    setRatingResult(null);
    setRatingError(null);

    const formData = new FormData(currentForm);
    const description = formData.get('description') as string;

    try {
      const input: RateMyKicksInput = {
        photoDataUri,
        description,
      };
      const result = await rateMyKicks(input);
      setRatingResult(result);
      toast({
        title: "Kicks Rated!",
        description: "Marlow AI has evaluated your sneaker.",
      });
    } catch (error: any) {
      console.error("Error rating kicks:", error);
      let userFacingError = "Could not get a rating for your sneaker. Please try again.";
      let toastDescription = "An error occurred while trying to rate your sneaker.";
      let toastTitle = "Rating Failed";

      if (error.message && (error.message.includes('API key') || error.message.includes('API_KEY_INVALID') || error.message.includes('PERMISSION_DENIED') || error.message.includes('permission denied') || error.message.includes('authentication') || error.message.includes('denied') || error.message.includes('GEMINI_API_KEY'))) {
        userFacingError = "AI Rating Failed: Could not connect to the AI service. Please check your API key in Settings > Secrets.";
        toastDescription = "AI Service Connection Error. Check Settings > Secrets.";
        toastTitle = "AI Connection Error";
      } else if (error.message && (error.message.includes('quota') || error.message.includes('RESOURCE_EXHAUSTED'))) {
        userFacingError = "AI Rating Failed: The AI service is currently experiencing high demand or has hit API limits. Please try again later.";
        toastDescription = "AI Service Quota Reached. Try again later.";
        toastTitle = "AI Quota Error";
      }
      
      setRatingError(userFacingError);
      toast({
        title: toastTitle,
        description: toastDescription,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <header className="text-center mb-12">
        <Wand2 className="mx-auto h-16 w-16 text-primary mb-4" />
        <h1 className="text-5xl font-headline font-bold text-primary">
          Rate My Kicks!
        </h1>
        <p className="text-xl text-muted-foreground mt-2">
          Upload a pic of your sneakers and let Marlow AI give you a fun rating.
        </p>
      </header>

      <Card className="w-full shadow-lg">
        <form onSubmit={handleSubmit} ref={formRef}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Submit Your Sneaker</CardTitle>
            <CardDescription>Upload a photo and optionally add some notes.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="photo">Sneaker Photo</Label>
              <div className="flex items-center justify-center w-full">
                <Label 
                  htmlFor="photo" 
                  className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer border-input bg-muted hover:bg-muted/80 relative"
                >
                  {photoDataUri ? (
                    <Image src={photoDataUri} alt="Sneaker preview" fill sizes="100vw" className="object-contain rounded-md" />
                  ) : (
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                      <p className="mb-1 text-sm text-muted-foreground">
                        <span className="font-semibold">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">PNG or JPG (Max 5MB)</p>
                    </div>
                  )}
                  <Input id="photo" name="photo" type="file" className="hidden" accept="image/png, image/jpeg" required onChange={handleFileChange} disabled={isSubmitting} />
                </Label>
              </div>
              {fileName && !photoDataUri && <p className="text-sm text-muted-foreground mt-1">Selected: {fileName}</p>}
              {photoDataUri && <Button type="button" variant="link" size="sm" className="mt-1 text-xs text-destructive hover:text-destructive/80" onClick={() => {setPhotoDataUri(null); setFileName(''); const photoInput = formRef.current?.elements.namedItem('photo') as HTMLInputElement | null; if(photoInput) photoInput.value = '';}}>Clear image</Button>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Optional Notes (e.g., model, year, special details)</Label>
              <Textarea id="description" name="description" placeholder="Tell us a bit about these kicks..." disabled={isSubmitting} />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isSubmitting || !photoDataUri}>
              {isSubmitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Rate My Kicks!
            </Button>
          </CardFooter>
        </form>
      </Card>

      {ratingError && (
        <Alert variant="destructive" className="mt-6">
          <Wand2 className="h-4 w-4" />
          <AlertTitle>Rating Error</AlertTitle>
          <AlertDescription>{ratingError}</AlertDescription>
        </Alert>
      )}

      {ratingResult && (
        <Card className="mt-8 w-full shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-primary flex items-center">
              <Sparkles className="mr-2 h-6 w-6" /> Marlow AI's Rating
            </CardTitle>
            <CardDescription>Here's what our AI thinks of your kicks!</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 py-6">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Sneaker Guess</h3>
              <p className="text-lg font-semibold text-foreground">{ratingResult.sneakerNameGuess}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-muted-foreground flex items-center">
                <Star className="mr-1.5 h-4 w-4 text-yellow-400 fill-current" /> Hype Score
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-2xl font-bold text-primary">{ratingResult.hypeScore}/10</p>
                <div className="w-full bg-muted rounded-full h-3">
                  <div 
                    className="bg-primary h-3 rounded-full transition-all duration-500 ease-out" 
                    style={{ width: `${ratingResult.hypeScore * 10}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground flex items-center">
                <FileText className="mr-1.5 h-4 w-4" /> Style Notes
              </h3>
              <p className="text-foreground italic mt-1">"{ratingResult.styleNotes}"</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground flex items-center">
               <Sparkles className="mr-1.5 h-4 w-4" /> Rarity Comment
              </h3>
              <p className="text-foreground mt-1">{ratingResult.rarityComment}</p>
            </div>
             <div>
              <h3 className="text-sm font-medium text-muted-foreground flex items-center">
                <MessageSquare className="mr-1.5 h-4 w-4" /> Overall Feedback
              </h3>
              <p className="text-foreground font-medium mt-1">"{ratingResult.overallFeedback}"</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
