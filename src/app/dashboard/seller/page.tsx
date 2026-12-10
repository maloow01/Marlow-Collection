
"use client"; 
// Using "use client" as this page will likely have dynamic, client-side elements for interaction, 
// even if data fetching becomes server-side later. For mock data, it's fine.

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BarChart, DollarSign, Edit, Eye, ListChecks, Package, Star, Trash2, BadgeCheck, Users, MessageSquare, Send, Award, Zap } from "lucide-react"; // Added Award, Zap
import Link from "next/link";
import Image from "next/image"; 

// Mock data for now
const mockListings = [
  { id: '1', name: 'Retro High Flyer', price: 250, status: 'Active', views: 120, sales: 5, imageUrl: 'https://placehold.co/100x75.png', dataAiHint: 'basketball shoe' },
  { id: '2', name: 'Street Smart Runner', price: 120, status: 'Pending Review', views: 30, sales: 0, imageUrl: 'https://placehold.co/100x75.png', dataAiHint: 'running shoe' },
  { id: '3', name: 'Urban Explorer', price: 180, status: 'Active', views: 250, sales: 12, imageUrl: 'https://placehold.co/100x75.png', dataAiHint: 'lifestyle sneaker' },
];
const mockSalesData = { totalRevenue: 4850, totalSales: 17, conversionRate: "5.86%" }; // conversionRate is illustrative
const mockPayouts = [
  { id: 'p1', date: '2024-08-15', amount: 2700, status: 'Completed' },
  { id: 'p2', date: '2024-08-01', amount: 2150, status: 'Completed' },
  { id: 'p3', date: '2024-07-15', amount: 1500, status: 'Processing' },
];

const mockMessages = [
    { id: 'msg1', sender: 'BuyerBob', senderAvatar: 'https://placehold.co/40x40.png', dataAiHintAvatar: 'user avatar', snippet: 'Hey, is the Retro High Flyer still available in size 10?', timestamp: '2 hours ago', unread: true, sneakerName: 'Retro High Flyer' },
    { id: 'msg2', sender: 'CollectorCate', senderAvatar: 'https://placehold.co/40x40.png', dataAiHintAvatar: 'user avatar', snippet: 'Great condition on the Urban Explorer! Any flexibility on price?', timestamp: '1 day ago', unread: false, sneakerName: 'Urban Explorer' },
    { id: 'msg3', sender: 'NewbieNick', senderAvatar: 'https://placehold.co/40x40.png', dataAiHintAvatar: 'user avatar', snippet: 'Just wondering about shipping times for the Street Smart Runner.', timestamp: '3 days ago', unread: false, sneakerName: 'Street Smart Runner' },
];

// Mock Seller Profile including Achievements
const mockSellerProfile = {
  isMarlowCertified: true,
  achievements: [
    { id: 'ach1', name: 'Top Rated Seller', icon: Star, description: 'Consistently high ratings from buyers.' },
    { id: 'ach2', name: 'Speedy Shipper', icon: Zap, description: 'Ships items out quickly.' },
    { id: 'ach3', name: 'Community Pillar', icon: Award, description: 'Valuable contributions to the Marlow community.' },
  ],
};

export default function SellerDashboardPage() {
  const { isMarlowCertified, achievements } = mockSellerProfile;

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-8">
      <header className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-4xl font-headline font-bold text-primary">Seller Dashboard</h1>
        <Button asChild size="lg">
          <Link href="/sell"><Package className="mr-2 h-5 w-5" /> List a New Sneaker</Link>
        </Button>
      </header>

      {/* Seller Status & Achievements Card */}
      <Card className="shadow-lg border border-primary/20">
        <CardHeader>
          <CardTitle className="font-headline text-xl flex items-center">
            <BadgeCheck className="mr-2 h-6 w-6 text-primary" /> Your Seller Status & Achievements
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {isMarlowCertified ? (
            <div className="flex items-center gap-3 p-4 bg-green-100 dark:bg-green-900/30 rounded-md mb-4">
              <Star className="h-8 w-8 text-yellow-500 fill-yellow-400" />
              <div>
                <Badge variant="default" className="text-md px-4 py-1.5 bg-primary">Marlow Certified</Badge>
                <p className="text-muted-foreground mt-1">Congratulations! You're a trusted seller with enhanced visibility.</p>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-muted-foreground mb-2">
                Become a <strong className="text-primary">Marlow Certified</strong> seller to gain buyer trust and more visibility for your listings.
              </p>
              <p className="text-sm text-muted-foreground">
                Typically requires consistent positive reviews, detailed and accurate listings, prompt shipping, and a good overall track record on the platform. Keep up the great work!
              </p>
              <Button variant="link" className="px-0 mt-2 text-primary hover:text-primary/80" disabled>Learn More (Coming Soon)</Button>
            </div>
          )}

          {achievements && achievements.length > 0 && (
            <div>
              <h3 className="font-semibold text-md text-foreground mb-2">Your Achievements:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {achievements.map(achievement => (
                  <div key={achievement.id} className="flex items-center p-3 bg-muted/40 dark:bg-muted/20 rounded-md shadow-sm">
                    <achievement.icon className="h-6 w-6 mr-3 text-primary" />
                    <div>
                      <p className="font-medium text-sm text-foreground">{achievement.name}</p>
                      <p className="text-xs text-muted-foreground">{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Active Listings Card */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-xl flex items-center">
            <ListChecks className="mr-2 h-6 w-6 text-primary" /> My Listings ({mockListings.length})
          </CardTitle>
          <CardDescription>Manage your current sneaker listings. (Actions are placeholders)</CardDescription>
        </CardHeader>
        <CardContent>
          {mockListings.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[80px] sm:w-[100px]">Image</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="text-center sm:text-left">Views</TableHead>
                    <TableHead className="text-center sm:text-left">Sales</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockListings.map((listing) => (
                    <TableRow key={listing.id}>
                      <TableCell>
                        <Image 
                          src={listing.imageUrl} 
                          alt={listing.name} 
                          width={80}
                          height={60}
                          className="rounded-md object-cover" 
                          data-ai-hint={listing.dataAiHint}
                        />
                      </TableCell>
                      <TableCell className="font-medium">{listing.name}</TableCell>
                      <TableCell className="text-right">${listing.price.toFixed(2)}</TableCell>
                      <TableCell className="text-center sm:text-left">{listing.views}</TableCell>
                      <TableCell className="text-center sm:text-left">{listing.sales}</TableCell>
                      <TableCell className="text-center">
                        <Badge 
                          variant={listing.status === 'Active' ? 'default' : (listing.status === 'Pending Review' ? 'secondary' : 'outline')}
                          className={`${
                            listing.status === 'Active' ? 'bg-green-600 hover:bg-green-700 text-primary-foreground' : 
                            (listing.status === 'Pending Review' ? 'bg-yellow-500 hover:bg-yellow-600 text-primary-foreground' : 
                            'border-muted-foreground text-muted-foreground')
                          } whitespace-nowrap`}
                        >
                          {listing.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right space-x-1">
                        <Button variant="ghost" size="icon" title="View Listing (Coming Soon)" disabled><Eye className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" title="Edit Listing (Coming Soon)" disabled><Edit className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" title="Remove Listing (Coming Soon)" disabled><Trash2 className="h-4 w-4 text-destructive" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">You have no active listings.</p>
              <Button asChild>
                <Link href="/sell"><Package className="mr-2 h-4 w-4" /> List Your First Sneaker</Link>
              </Button>
            </div>
          )}
        </CardContent>
         <CardFooter className="border-t pt-4">
            <Button variant="outline" className="w-full sm:w-auto ml-auto" disabled>View All Listings (Coming Soon)</Button>
        </CardFooter>
      </Card>

      {/* Sales Overview Card */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-xl flex items-center">
            <BarChart className="mr-2 h-6 w-6 text-primary" /> Sales Overview
          </CardTitle>
          <CardDescription>Your performance at a glance.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-muted/30 dark:bg-muted/10 rounded-lg shadow">
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                    <p className="text-3xl font-bold text-primary">${mockSalesData.totalRevenue.toFixed(2)}</p>
                </div>
                <div className="p-4 bg-muted/30 dark:bg-muted/10 rounded-lg shadow">
                    <p className="text-sm text-muted-foreground">Total Sales</p>
                    <p className="text-3xl font-bold text-primary">{mockSalesData.totalSales}</p>
                </div>
                <div className="p-4 bg-muted/30 dark:bg-muted/10 rounded-lg shadow">
                    <p className="text-sm text-muted-foreground">Avg. Sale Price</p>
                    <p className="text-3xl font-bold text-primary">${(mockSalesData.totalRevenue / (mockSalesData.totalSales || 1)).toFixed(2)}</p>
                </div>
            </div>
            {/* Placeholder for chart */}
            <div className="md:col-span-3 text-center py-8 text-muted-foreground bg-muted/20 dark:bg-muted/5 rounded-md">
                Detailed sales chart and analytics are coming soon to help you track your progress.
            </div>
        </CardContent>
      </Card>
      
      {/* Buyer Messages Card */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-xl flex items-center">
             <MessageSquare className="mr-2 h-6 w-6 text-primary" /> Buyer Messages
          </CardTitle>
          <CardDescription>Recent communications from potential buyers. (Feature is mock)</CardDescription>
        </CardHeader>
        <CardContent>
          {mockMessages.length > 0 ? (
            <div className="space-y-4">
              {mockMessages.map((message) => (
                <div key={message.id} className={`flex items-start gap-3 p-3 rounded-md ${message.unread ? 'bg-primary/5 border border-primary/20' : 'bg-muted/30'}`}>
                  <Avatar className="h-10 w-10 border">
                    <AvatarImage src={message.senderAvatar} alt={message.sender} data-ai-hint={message.dataAiHintAvatar} />
                    <AvatarFallback>{message.sender.substring(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <p className="font-semibold text-sm text-foreground">{message.sender}</p>
                      <p className="text-xs text-muted-foreground">{message.timestamp}</p>
                    </div>
                    <p className="text-xs text-muted-foreground italic">re: {message.sneakerName}</p>
                    <p className="text-sm text-muted-foreground mt-1 truncate">{message.snippet}</p>
                  </div>
                  {message.unread && <div className="h-2.5 w-2.5 bg-primary rounded-full self-center shrink-0"></div>}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-muted/20 dark:bg-muted/5 rounded-md">
              <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No messages yet.</p>
            </div>
          )}
        </CardContent>
        <CardFooter className="border-t pt-4">
            <Button variant="outline" className="w-full sm:w-auto ml-auto" disabled>View All Messages (Coming Soon)</Button>
        </CardFooter>
      </Card>


      {/* Payouts Card */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-xl flex items-center">
            <DollarSign className="mr-2 h-6 w-6 text-primary" /> Recent Payouts
          </CardTitle>
          <CardDescription>Track your earnings. (Data is mock)</CardDescription>
        </CardHeader>
        <CardContent>
           {mockPayouts.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockPayouts.map((payout) => (
                    <TableRow key={payout.id}>
                      <TableCell>{payout.date}</TableCell>
                      <TableCell className="text-right font-medium">${payout.amount.toFixed(2)}</TableCell>
                      <TableCell className="text-center">
                        <Badge 
                          variant={payout.status === 'Completed' ? 'default' : (payout.status === 'Processing' ? 'secondary' : 'outline')}
                          className={`${
                            payout.status === 'Completed' ? 'bg-green-600 hover:bg-green-700 text-primary-foreground' : 
                            (payout.status === 'Processing' ? 'bg-yellow-500 hover:bg-yellow-600 text-primary-foreground' : 
                            'border-muted-foreground text-muted-foreground')
                          } whitespace-nowrap`}
                        >
                          {payout.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
             <p className="text-muted-foreground py-4 text-center">No payouts processed yet.</p>
          )}
        </CardContent>
        <CardFooter className="border-t pt-4">
            <Button variant="outline" className="w-full sm:w-auto ml-auto" disabled>View Payout History (Coming Soon)</Button>
        </CardFooter>
      </Card>

    </div>
  );
}

    