import { colleges } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, BookOpen, Building, Sparkles } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import AdmissionInsights from "./_components/admission-insights";

export default function CollegeDetailPage({ params }: { params: { id: string } }) {
  const college = colleges.find((c) => c.id === params.id);

  if (!college) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find(
    (img) => img.id === college.imageId
  );

  return (
    <div className="flex flex-col gap-8">
      <Card className="overflow-hidden">
        <div className="relative h-64 w-full md:h-80">
          {placeholder && (
            <Image
              src={placeholder.imageUrl}
              alt={college.name}
              fill
              className="object-cover"
              data-ai-hint={placeholder.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <h1 className="text-4xl font-bold tracking-tight text-white">
              {college.name}
            </h1>
            <p className="text-lg text-white/90">{college.location}</p>
          </div>
        </div>
      </Card>
      
      <p className="text-lg text-muted-foreground">{college.description}</p>

      <Separator />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="text-primary" /> Courses
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {college.courses.map((course) => (
              <Badge key={course} variant="secondary">{course}</Badge>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="text-primary" /> Notable Faculty
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {college.faculty.map((f) => (
                <li key={f.name}>
                  <p className="font-medium">{f.name}</p>
                  <p className="text-sm text-muted-foreground">{f.department}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="text-primary" /> Campus Life
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{college.campusLife}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="text-primary" /> AI-Driven Admission Insights
          </CardTitle>
          <CardDescription>
            Summarized from public student reviews to give you an edge.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdmissionInsights reviews={college.reviews} />
        </CardContent>
      </Card>

    </div>
  );
}
