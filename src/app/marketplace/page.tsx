
"use client";

import { useState, useEffect, useMemo } from 'react';
import SneakerCard from '@/components/shared/SneakerCard';
import type { Sneaker, SneakerCondition } from '@/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Filter, Search, RefreshCcw, ListFilter, SortAsc, Bookmark, Folders } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { allMockSneakers } from '@/data/mock-sneakers';


const mockConditions: (SneakerCondition | 'all')[] = ['all', 'new', 'used', 'refurbished'];
const mockSortOptions = [
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
];

export default function MarketplacePage() {
  const [displayedSneakers, setDisplayedSneakers] = useState<Sneaker[]>(allMockSneakers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedCondition, setSelectedCondition] = useState<SneakerCondition | 'all'>('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const { toast } = useToast();

  const mockBrands = useMemo(() => {
    const brands = new Set(allMockSneakers.map(sneaker => sneaker.brand));
    return ['All', ...Array.from(brands).sort()];
  }, []);

  useEffect(() => {
    let filtered = [...allMockSneakers];

    if (searchTerm) {
        filtered = filtered.filter(sneaker => 
            sneaker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            sneaker.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
            sneaker.model.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    if (selectedBrand !== 'All') {
        filtered = filtered.filter(sneaker => sneaker.brand === selectedBrand);
    }

    if (selectedCondition !== 'all') {
        filtered = filtered.filter(sneaker => sneaker.condition === selectedCondition);
    }

    if (minPrice) {
        filtered = filtered.filter(sneaker => sneaker.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
        filtered = filtered.filter(sneaker => sneaker.price <= parseFloat(maxPrice));
    }
    
    if (sortBy === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
        filtered.sort((a,b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'newest') {
      // Assuming IDs like 'marlow-ks-1', 'marlow-ks-2' are in order of addition (newest has higher number)
      // Or implement a dateAdded field if more robust sorting is needed
      filtered.sort((a,b) => {
        const numA = parseInt(a.id.split('-')[2] || '0');
        const numB = parseInt(b.id.split('-')[2] || '0');
        return numB - numA;
      });
    }
    

    setDisplayedSneakers(filtered);
  }, [searchTerm, selectedBrand, selectedCondition, minPrice, maxPrice, sortBy]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedBrand('All');
    setSelectedCondition('all');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('newest');
  };

  const handleSaveSearch = () => {
    toast({
      title: "Search Saved (Mock)",
      description: "Your current search criteria and filters have been saved. (This is a mock feature)",
    });
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-4xl font-headline font-bold text-center sm:text-left text-primary">
          Sneaker Marketplace
        </h1>
        <Button variant="outline" disabled>
            <Folders className="mr-2 h-4 w-4" /> My Saved Searches (Soon)
        </Button>
      </div>

      <Card className="mb-8 shadow-md">
        <CardHeader>
          <CardTitle className="font-headline text-xl text-primary flex items-center">
            <ListFilter className="mr-2 h-5 w-5" /> Filter & Sort Options
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
            <div>
              <Label htmlFor="search" className="text-sm font-medium">Search by Name/Brand</Label>
              <div className="relative">
                <Input 
                  id="search" 
                  placeholder="e.g., Air Force 1, Adidas..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>
            <div>
              <Label htmlFor="brand-select" className="text-sm font-medium">Brand</Label>
              <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                <SelectTrigger id="brand-select">
                  <SelectValue placeholder="Select brand" />
                </SelectTrigger>
                <SelectContent>
                  {mockBrands.map(brand => (
                    <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
             <div>
              <Label htmlFor="condition-select" className="text-sm font-medium">Condition</Label>
              <Select value={selectedCondition} onValueChange={(value) => setSelectedCondition(value as SneakerCondition | 'all')}>
                <SelectTrigger id="condition-select">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  {mockConditions.map(condition => (
                    <SelectItem key={condition} value={condition} className="capitalize">{condition}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-2">
                <div>
                    <Label htmlFor="min-price" className="text-sm font-medium">Min Price (KSh)</Label>
                    <Input id="min-price" type="number" placeholder="0" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="max-price" className="text-sm font-medium">Max Price (KSh)</Label>
                    <Input id="max-price" type="number" placeholder="Any" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
                </div>
            </div>
            <div>
              <Label htmlFor="sort-by" className="text-sm font-medium">Sort By</Label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger id="sort-by">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {mockSortOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col sm:flex-row items-end gap-2">
                 <Button onClick={handleSaveSearch} variant="default" className="w-full sm:flex-1">
                    <Bookmark className="mr-2 h-4 w-4" /> Save Search
                </Button>
                 <Button onClick={handleResetFilters} variant="outline" className="w-full sm:flex-1">
                    <RefreshCcw className="mr-2 h-4 w-4" /> Reset
                </Button>
            </div>
          </div>
           <p className="text-xs text-center text-muted-foreground pt-2">
            Displaying {displayedSneakers.length} of {allMockSneakers.length} sneakers.
          </p>
        </CardContent>
      </Card>
      
      {displayedSneakers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayedSneakers.map((sneaker) => (
            <SneakerCard key={sneaker.id} sneaker={sneaker} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <Filter className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
          <p className="text-xl text-muted-foreground">No sneakers match your current filters.</p>
          <p className="text-sm text-muted-foreground">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
}

    