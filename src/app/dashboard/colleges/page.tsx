'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { colleges, type College } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  ArrowRight,
  Search,
  MapPin,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { findCollegesByLocationAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function CollegesPage() {
  const [search, setSearch] = useState('');
  const [locationLoading, setLocationLoading] = useState(false);
  const { toast } = useToast();
  const [nearbyColleges, setNearbyColleges] = useState<College[] | null>(null);
  const [locationSearchQuery, setLocationSearchQuery] = useState<string | null>(null);

  const allColleges = colleges;

  const handleLocationSearch = () => {
    setLocationLoading(true);
    setNearbyColleges(null);
    setLocationSearchQuery(null);
    setSearch('');
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const result = await findCollegesByLocationAction(
          `${latitude}, ${longitude}`
        );

        if (result.error) {
          toast({
            title: 'Error',
            description: result.error,
            variant: 'destructive',
          });
        } else if (result.colleges) {
            const foundColleges = allColleges.filter(c => result.colleges!.includes(c.name));
            setNearbyColleges(foundColleges);
            setLocationSearchQuery(result.searchQuery || 'your area');
        }
        setLocationLoading(false);
      },
      (error) => {
        console.error(error);
        toast({
          title: 'Location Error',
          description: 'Could not get your location. Please enable location services in your browser.',
          variant: 'destructive',
        });
        setLocationLoading(false);
      }
    );
  };
  
  const collegesToDisplay = nearbyColleges ?? allColleges.filter(
      (college) =>
        college.name.toLowerCase().includes(search.toLowerCase()) ||
        college.location.toLowerCase().includes(search.toLowerCase()) ||
        college.courses.some((course) =>
          course.toLowerCase().includes(search.toLowerCase())
        )
    );

  const getPlaceholderImage = (imageId: string) => {
    return PlaceHolderImages.find((img) => img.id === imageId);
  };
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setNearbyColleges(null);
    setLocationSearchQuery(null);
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Find Your College</h1>
        <p className="text-muted-foreground">
          Search for colleges by name, location, or course.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search colleges..."
            className="w-full pl-10"
            value={search}
            onChange={handleSearchChange}
          />
        </div>
        <Button onClick={handleLocationSearch} disabled={locationLoading}>
          {locationLoading ? (
            <Loader2 className="mr-2 size-4 animate-spin" />
          ) : (
            <MapPin className="mr-2 size-4" />
          )}
          Find Colleges Near Me
        </Button>
      </div>
      
       {locationSearchQuery && (
        <Alert>
          <Sparkles className="h-4 w-4" />
          <AlertTitle>Showing AI-powered results!</AlertTitle>
          <AlertDescription>
            Displaying colleges found in and around {locationSearchQuery}. <Button variant="link" className="p-0 h-auto" onClick={() => { setNearbyColleges(null); setLocationSearchQuery(null); }}>Clear results</Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {collegesToDisplay.map((college) => {
          const placeholder = getPlaceholderImage(college.imageId);
          return (
            <Card
              key={college.id}
              className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow"
            >
              <CardHeader className="p-0">
                {placeholder && (
                  <div className="aspect-[3/2] w-full overflow-hidden">
                    <Image
                      src={placeholder.imageUrl}
                      alt={placeholder.description}
                      width={600}
                      height={400}
                      data-ai-hint={placeholder.imageHint}
                      className="object-cover w-full h-full"
                    />
                  </div>
                )}
              </CardHeader>
              <CardContent className="p-6 flex-grow">
                <CardTitle className="mb-2">{college.name}</CardTitle>
                <CardDescription>{college.location}</CardDescription>
                <p className="mt-4 text-sm text-muted-foreground line-clamp-2">
                  {college.description}
                </p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button asChild className="w-full">
                  <Link href={`/dashboard/colleges/${college.id}`}>
                    View Details <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
      {collegesToDisplay.length === 0 && (
        <div className="col-span-full flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-12 text-center">
          <p className="text-muted-foreground">
            No colleges found matching your criteria.
          </p>
        </div>
      )}
    </div>
  );
}
