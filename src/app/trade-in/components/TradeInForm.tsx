
"use client";

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { UploadCloud } from 'lucide-react';

export default function TradeInForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const [fileName, setFileName] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const router = useRouter();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      setSelectedFiles(Array.from(files));
      if (files.length === 1) {
        setFileName(files[0].name);
      } else {
        setFileName(`${files[0].name} and ${files.length - 1} more file${files.length - 1 > 1 ? 's' : ''}`);
      }
    } else {
      setSelectedFiles([]);
      setFileName('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('sneakerName', (event.target as any).sneakerName.value);
      formData.append('condition', (event.target as any).condition.value);
      selectedFiles.forEach(file => {
        formData.append('photos', file);
      });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500)); 
      // await submitTradeInForm(formData); // In a real app, you'd await this

      toast({
        title: "Trade-In Details Submitted!",
        description: "We've received your trade-in request. Please proceed to subscribe to get your valuation and continue.",
        variant: "default",
      });
      
      (event.target as HTMLFormElement).reset();
      setFileName('');
      setSelectedFiles([]);
      router.push('/subscription');
    } catch (error) {
      console.error("Error submitting trade-in details:", error);
      toast({
        title: "Trade-In Submission Failed",
        description: "Could not submit your trade-in request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // const submitTradeInForm = async (formData: FormData) => {
  //   console.log('Ready to submit form data:', formData);
  //   // TODO: Implement actual API call here
  //   // Example:
  //   // const response = await fetch('/api/trade-in', {
  //   //   method: 'POST',
  //   //   body: formData,
  //   // });
  //   // const data = await response.json();
  //   // Handle API response (e.g., display initial estimate)
  // };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Submit Your Sneakers</CardTitle>
        <CardDescription>Fill out the form below to get a trade-in valuation.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="sneakerName">Sneaker Name / Model</Label>
            <Input id="sneakerName" name="sneakerName" placeholder="e.g., Air Jordan 1 Retro High" required disabled={isSubmitting} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="condition">Condition Description</Label>
            <Textarea id="condition" name="condition" placeholder="e.g., Gently used, minor scuffs on sole, original box included" required disabled={isSubmitting} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="photos">Upload Photos (Front, Back, Sides, Soles)</Label>
            <div className="flex items-center justify-center w-full">
                <Label 
                    htmlFor="photos" 
                    className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer border-input bg-muted hover:bg-muted/80"
                >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                        <p className="mb-1 text-sm text-muted-foreground">
                            <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-muted-foreground">High-quality images (PNG, JPG)</p>
                    </div>
                    <Input id="photos" name="photos" type="file" className="hidden" multiple accept="image/*" required disabled={isSubmitting} onChange={handleFileChange} />
                </Label>
            </div>
            {fileName && <p className="text-sm text-muted-foreground mt-1">Selected: {fileName}</p>}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-stretch">
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting Details...' : 'Proceed to Subscription'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
