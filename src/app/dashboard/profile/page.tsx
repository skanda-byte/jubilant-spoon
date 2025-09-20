'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { getCareerRecommendationsAction } from '@/lib/actions';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Lightbulb, Loader2, Zap } from 'lucide-react';
import type { PersonalizedCareerRecommendationsOutput } from '@/ai/flows/personalized-career-recommendations';

const initialState = {
  message: '',
  recommendations: undefined,
  errors: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Zap className="mr-2 h-4 w-4" />
          Generate Career Paths
        </>
      )}
    </Button>
  );
}

export default function ProfilePage() {
  const [state, formAction] = useActionState(
    getCareerRecommendationsAction,
    initialState
  );
  const { toast } = useToast();
  const [recommendations, setRecommendations] = useState<
    PersonalizedCareerRecommendationsOutput['careerPaths']
  >([]);

  useEffect(() => {
    if (state.message === 'success' && state.recommendations) {
      setRecommendations(state.recommendations.careerPaths);
      toast({
        title: 'Success!',
        description: 'Your personalized career recommendations are ready.',
      });
    } else if (state.message && state.message !== 'success') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <form action={formAction}>
          <Card>
            <CardHeader>
              <CardTitle>Your Profile</CardTitle>
              <CardDescription>
                Tell us about yourself to get personalized career
                recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="education">Highest Education</Label>
                <Input
                  id="education"
                  name="education"
                  placeholder="e.g., Bachelor's in Computer Science"
                  defaultValue="Bachelor's in Computer Science"
                />
                {state.errors?.education && (
                  <p className="text-sm text-destructive">
                    {state.errors.education[0]}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="skills">Skills</Label>
                <Input
                  id="skills"
                  name="skills"
                  placeholder="e.g., Python, Project Management, Public Speaking"
                  defaultValue="Python, Team Leadership, SQL"
                />
                {state.errors?.skills && (
                  <p className="text-sm text-destructive">
                    {state.errors.skills[0]}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="interests">Stream of Interest</Label>
                <Input
                  id="interests"
                  name="interests"
                  placeholder="e.g., Technology, Healthcare, Creative Arts"
                  defaultValue="Technology, Artificial Intelligence, Gaming"
                />
                {state.errors?.interests && (
                  <p className="text-sm text-destructive">
                    {state.errors.interests[0]}
                  </p>
                )}
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </Card>
        </form>
      </div>

      <div className="lg:col-span-3">
        <Card className="min-h-full">
          <CardHeader>
            <CardTitle>AI-Powered Career Recommendations</CardTitle>
            <CardDescription>
              Based on your profile, here are some career paths you might excel
              in.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {recommendations.length > 0 ? (
              <ul className="space-y-4">
                {recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <Lightbulb className="mt-1 h-5 w-5 flex-shrink-0 text-amber-500" />
                    <div>
                      <p className="font-semibold">{rec.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {rec.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-12 text-center">
                <p className="text-muted-foreground">
                  Your recommended career paths will appear here once you fill
                  out your profile.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
