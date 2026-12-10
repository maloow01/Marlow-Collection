
"use client";

import { useState, type FormEvent } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { generateSocialMediaCopy, type GenerateSocialMediaCopyInput, type GenerateSocialMediaCopyOutput } from '@/ai/flows/generate-social-media-copy';
import type { SneakerCondition } from '@/types';
import { UploadCloud, Share2, Copy, Check, Loader2 } from 'lucide-react';

export default function SocialPromoForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const [photoDataUri, setPhotoDataUri] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [generatedContent, setGeneratedContent] = useState<GenerateSocialMediaCopyOutput | null>(null);
  const [copiedText, setCopiedText] = useState(false);
  const [copiedHashtags, setCopiedHashtags] = useState(false);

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
      toast({ title: "Photo required", description: "Please upload a photo of your sneaker.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    setGeneratedContent(null);
    const formData = new FormData(event.target as HTMLFormElement);
    const inputData: GenerateSocialMediaCopyInput = {
      photoDataUri,
      sneakerDescription: formData.get('sneakerDescription') as string,
      listingPrice: parseFloat(formData.get('listingPrice') as string),
      sneakerCondition: formData.get('sneakerCondition') as SneakerCondition,
    };

    try {
      const result = await generateSocialMediaCopy(inputData);
      setGeneratedContent(result);
      toast({ title: "Promotion Generated!", description: "Your social media copy is ready." });
    } catch (error: any) {
      console.error("Error generating social media copy:", error);
      let toastDescription = "Failed to generate social media copy. Please try again.";
      let toastTitle = "Error Generating Promotion";

      if (error.message && (error.message.includes('API key') || error.message.includes('API_KEY_INVALID') || error.message.includes('PERMISSION_DENIED') || error.message.includes('permission denied') || error.message.includes('authentication') || error.message.includes('denied') || error.message.includes('GEMINI_API_KEY'))) {
        toastDescription = "AI Service Connection Error. Check your API key in Settings > Secrets.";
        toastTitle = "AI Connection Error";
      } else if (error.message && (error.message.includes('quota') || error.message.includes('RESOURCE_EXHAUSTED'))) {
        toastDescription = "AI Service Quota Reached. Try again later to generate copy.";
        toastTitle = "AI Quota Error";
      }
      
      toast({ title: toastTitle, description: toastDescription, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyToClipboard = async (text: string, type: 'text' | 'hashtags') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'text') setCopiedText(true);
      if (type === 'hashtags') setCopiedHashtags(true);
      toast({ title: "Copied!", description: `${type === 'text' ? 'Text' : 'Hashtags'} copied to clipboard.` });
      setTimeout(() => {
        if (type === 'text') setCopiedText(false);
        if (type === 'hashtags') setCopiedHashtags(false);
      }, 2000);
    } catch (err) {
      console.error("Error copying to clipboard:", err);
      toast({ title: "Copy Failed", description: "Could not copy to clipboard.", variant: "destructive" });
    }
  };


  return (
    <>
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Sneaker Promotion Details</CardTitle>
          <CardDescription>Fill in the details to generate promotional content.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="photo">Sneaker Photo</Label>
              <div className="flex items-center justify-center w-full">
                  <Label 
                      htmlFor="photo" 
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer border-input bg-muted hover:bg-muted/80"
                  >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                          <p className="mb-1 text-sm text-muted-foreground">
                              <span className="font-semibold">Click to upload</span> or drag and drop
                          </p>
                          <p className="text-xs text-muted-foreground">PNG or JPG</p>
                      </div>
                      <Input id="photo" name="photo" type="file" className="hidden" accept="image/png, image/jpeg" required onChange={handleFileChange} disabled={isSubmitting} />
                  </Label>
              </div>
              {fileName && <p className="text-sm text-muted-foreground mt-1">Selected: {fileName}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="sneakerDescription">Sneaker Description</Label>
              <Textarea id="sneakerDescription" name="sneakerDescription" placeholder="e.g., Limited edition, vibrant colors, perfect for summer." required disabled={isSubmitting} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="listingPrice">Listing Price (USD)</Label>
                <Input id="listingPrice" name="listingPrice" type="number" placeholder="e.g., 150" required disabled={isSubmitting} step="0.01" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sneakerCondition">Condition</Label>
                <Select name="sneakerCondition" required disabled={isSubmitting} defaultValue="new">
                  <SelectTrigger id="sneakerCondition">
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="used">Used</SelectItem>
                    <SelectItem value="refurbished">Refurbished</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isSubmitting || !photoDataUri}>
              {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Generating...</> : <><Share2 className="mr-2 h-4 w-4" /> Generate Promotion</>}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {generatedContent && (
        <Card className="mt-8 w-full shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Generated Promotion</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <Label htmlFor="socialMediaCopy" className="font-semibold">Social Media Copy</Label>
                <Button variant="ghost" size="sm" onClick={() => handleCopyToClipboard(generatedContent.socialMediaCopy, 'text')}>
                  {copiedText ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  <span className="ml-1">{copiedText ? 'Copied!' : 'Copy'}</span>
                </Button>
              </div>
              <Textarea id="socialMediaCopy" value={generatedContent.socialMediaCopy} readOnly rows={5} className="bg-muted" />
            </div>
            <div>
            <div className="flex justify-between items-center mb-1">
                <Label htmlFor="suggestedHashtags" className="font-semibold">Suggested Hashtags</Label>
                <Button variant="ghost" size="sm" onClick={() => handleCopyToClipboard(generatedContent.suggestedHashtags.join(' '), 'hashtags')}>
                  {copiedHashtags ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  <span className="ml-1">{copiedHashtags ? 'Copied!' : 'Copy'}</span>
                </Button>
              </div>
              <Input id="suggestedHashtags" value={generatedContent.suggestedHashtags.join(' ')} readOnly className="bg-muted" />
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
