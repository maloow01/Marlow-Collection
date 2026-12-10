
"use client";

import { useState, type FormEvent, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import type { SneakerCondition } from '@/types';
import { UploadCloud, DollarSign, Wand2, Loader2 } from 'lucide-react';
import { estimateSneakerPrice, type EstimateSneakerPriceInput, type EstimateSneakerPriceOutput } from '@/ai/flows/estimate-sneaker-price-flow';


export default function SellForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const [condition, setCondition] = useState<SneakerCondition | ''>('');
  const [fileName, setFileName] = useState('');
  const router = useRouter();

  const [isEstimatingPrice, setIsEstimatingPrice] = useState(false);
  const [priceEstimate, setPriceEstimate] = useState<EstimateSneakerPriceOutput | null>(null);
  const [priceEstimateError, setPriceEstimateError] = useState<string | null>(null);

  const formRef = useRef<HTMLFormElement>(null);


  const handleGetPriceEstimate = async () => {
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const name = formData.get('sneakerName') as string;
    const brand = formData.get('brand') as string;
    const model = formData.get('model') as string;
    const currentCondition = condition || formData.get('condition') as SneakerCondition; // Use state or form data
    const description = formData.get('description') as string;

    if (!name || !brand || !model || !currentCondition) {
      toast({
        title: "Missing Details for Estimation",
        description: "Please fill in Sneaker Name, Brand, Model, and Condition to get a price estimate.",
        variant: "destructive",
      });
      return;
    }

    setIsEstimatingPrice(true);
    setPriceEstimate(null);
    setPriceEstimateError(null);

    try {
      const estimateInput: EstimateSneakerPriceInput = {
        sneakerName: name,
        brand,
        model,
        sneakerCondition: currentCondition,
        description,
      };
      const result = await estimateSneakerPrice(estimateInput);
      setPriceEstimate(result);
      const priceInput = formRef.current.elements.namedItem('price') as HTMLInputElement | null;
      if (priceInput && result.estimatedMinPrice && result.estimatedMaxPrice) {
        priceInput.value = ((result.estimatedMinPrice + result.estimatedMaxPrice) / 2).toFixed(2);
      }

    } catch (error: any) {
      console.error("Error estimating price:", error);
      let userFacingError = "Could not retrieve a price estimate. Please try again.";
      let toastDescription = "An error occurred while trying to estimate the price.";
      let toastTitle = "Price Estimation Failed";

      if (error.message && (error.message.includes('API key') || error.message.includes('API_KEY_INVALID') || error.message.includes('PERMISSION_DENIED') || error.message.includes('permission denied') || error.message.includes('authentication') || error.message.includes('denied') || error.message.includes('GEMINI_API_KEY'))) {
        userFacingError = "AI Price Estimation Failed: Could not connect to the AI service. Please check your API key in Settings > Secrets.";
        toastDescription = "AI Service Connection Error. Check Settings > Secrets.";
        toastTitle = "AI Connection Error";
      } else if (error.message && (error.message.includes('quota') || error.message.includes('RESOURCE_EXHAUSTED'))) {
        userFacingError = "AI Price Estimation Failed: The AI service is currently experiencing high demand or has hit API limits. Please try again later.";
        toastDescription = "AI Service Quota Reached. Try again later.";
        toastTitle = "AI Quota Error";
      }

      setPriceEstimateError(userFacingError);
      toast({
        title: toastTitle,
        description: toastDescription,
        variant: "destructive",
      });
    } finally {
      setIsEstimatingPrice(false);
    }
  };


  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      toast({
        title: "Listing Details Submitted!",
        description: "Your sneaker information has been received. Please proceed to subscribe to activate your listing.",
      });
      (event.target as HTMLFormElement).reset();
      setCondition('');
      setFileName('');
      setPriceEstimate(null);
      setPriceEstimateError(null);
      router.push('/subscription');
    } catch (error) {
      console.error("Error submitting sneaker listing:", error);
      toast({
        title: "Submission Failed",
        description: "Could not submit your sneaker details. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFileName(event.target.files[0].name);
    } else {
      setFileName('');
    }
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Sneaker Details</CardTitle>
        <CardDescription>Provide information about the sneaker you want to sell.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit} ref={formRef}>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="sneakerName">Sneaker Name</Label>
              <Input id="sneakerName" name="sneakerName" placeholder="e.g., Yeezy Boost 350 V2" required disabled={isSubmitting || isEstimatingPrice} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="brand">Brand</Label>
              <Input id="brand" name="brand" placeholder="e.g., Adidas" required disabled={isSubmitting || isEstimatingPrice} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="model">Model</Label>
              <Input id="model" name="model" placeholder="e.g., Zebra" required disabled={isSubmitting || isEstimatingPrice} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="size">Size</Label>
              <Input id="size" name="size" placeholder="e.g., US 9.5" required disabled={isSubmitting || isEstimatingPrice} />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="condition">Condition</Label>
            <Select 
              onValueChange={(value) => setCondition(value as SneakerCondition)} 
              value={condition}
              name="condition" 
              required 
              disabled={isSubmitting || isEstimatingPrice}
            >
              <SelectTrigger id="condition">
                <SelectValue placeholder="Select condition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="used">Used</SelectItem>
                <SelectItem value="refurbished">Refurbished</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" placeholder="Detailed description of your sneaker..." required disabled={isSubmitting || isEstimatingPrice} />
          </div>

          <div className="space-y-2">
            <Button type="button" variant="outline" onClick={handleGetPriceEstimate} disabled={isEstimatingPrice || isSubmitting} className="w-full md:w-auto">
              {isEstimatingPrice ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Get AI Price Estimate
            </Button>
            {priceEstimate && (
              <Alert className="mt-2">
                <Wand2 className="h-4 w-4" />
                <AlertTitle>AI Price Estimate</AlertTitle>
                <AlertDescription>
                  Estimated Range: ${priceEstimate.estimatedMinPrice.toFixed(2)} - ${priceEstimate.estimatedMaxPrice.toFixed(2)} {priceEstimate.currency}
                  {priceEstimate.justification && <p className="text-xs mt-1">{priceEstimate.justification}</p>}
                   <p className="text-xs mt-1 text-muted-foreground">The average of this range has been pre-filled in the price field below. You can adjust it as needed.</p>
                </AlertDescription>
              </Alert>
            )}
            {priceEstimateError && (
              <Alert variant="destructive" className="mt-2">
                <AlertTitle>Estimation Error</AlertTitle>
                <AlertDescription>{priceEstimateError}</AlertDescription>
              </Alert>
            )}
          </div>


          <div className="space-y-2">
            <Label htmlFor="price">Your Price (USD)</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="price" name="price" type="number" placeholder="e.g., 220" required disabled={isSubmitting} className="pl-8" step="0.01" />
            </div>
          </div>


          <div className="space-y-2">
            <Label htmlFor="photos">Upload Photos</Label>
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
        <CardFooter>
          <Button type="submit" className="w-full" disabled={isSubmitting || isEstimatingPrice}>
            {isSubmitting ? 'Submitting Details...' : 'Proceed to Subscription'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
