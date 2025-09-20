'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, Loader2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { getCareerSuggestionsFromAssessmentAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import type { CareerSuggestionsFromAssessmentOutput } from '@/ai/flows/career-suggestions-from-assessment';

export default function AssessmentPage() {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] =
    useState<CareerSuggestionsFromAssessmentOutput | null>(null);
  const { toast } = useToast();

  const assessmentQuestions = [
    {
      id: 'q1',
      question: 'What activities make you lose track of time?',
      prompt:
        "Think about hobbies, subjects in school, or even parts of a job you've had. What do you enjoy doing so much that hours feel like minutes?",
    },
    {
      id: 'q2',
      question: 'What are you naturally good at?',
      prompt:
        "Consider skills that come easily to you, even if you don't think of them as 'skills.' Are you good at organizing, explaining things, making people feel comfortable, or solving puzzles?",
    },
    {
      id: 'q3',
      question:
        'If you could solve one problem in the world, what would it be?',
      prompt:
        'This can reveal your core values and passions. Think about what matters most to you, whether it\'s on a local or global scale.',
    },
    {
      id: 'q4',
      question: 'What kind of work environment do you prefer?',
      prompt:
        'Do you thrive in a collaborative team setting, or do you do your best work alone? Do you prefer a fast-paced, bustling environment or a quiet, focused one?',
    },
    {
      id: 'q5',
      question: 'What skills do you want to learn or improve?',
      prompt:
        "Think about what you'd like to be better at. This could be a technical skill (like coding), a creative skill (like design), or a soft skill (like public speaking).",
    },
  ];
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleAnswerChange = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const allQuestionsAnswered =
    Object.keys(answers).length === assessmentQuestions.length &&
    Object.values(answers).every((a) => a.trim() !== '');

  const handleGenerateSuggestions = async () => {
    if (!allQuestionsAnswered) {
      toast({
        title: 'Please answer all questions',
        description:
          'You must fill out all fields before generating suggestions.',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    setSuggestions(null);

    const assessmentData = assessmentQuestions.map((q) => ({
      question: q.question,
      answer: answers[q.id],
    }));

    const result = await getCareerSuggestionsFromAssessmentAction(
      JSON.stringify(assessmentData)
    );

    if (result.error) {
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      });
    } else if (result.data) {
      setSuggestions(result.data);
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Skills Self-Assessment
        </h1>
        <p className="text-muted-foreground">
          Take some time to reflect on your strengths and interests.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Reflection Questions</CardTitle>
              <CardDescription>
                Use the space below each question to jot down your thoughts.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {assessmentQuestions.map((item) => (
                  <AccordionItem key={item.id} value={item.id}>
                    <AccordionTrigger className="text-left font-semibold">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4">
                      <p className="text-muted-foreground">{item.prompt}</p>
                      <Textarea
                        placeholder="Your thoughts..."
                        className="min-h-[120px]"
                        value={answers[item.id] || ''}
                        onChange={(e) =>
                          handleAnswerChange(item.id, e.target.value)
                        }
                      />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>AI Career Suggestions</CardTitle>
              <CardDescription>
                Once you answer all questions, generate career ideas based on your
                reflections.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : suggestions ? (
                <ul className="space-y-4">
                  {suggestions.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Lightbulb className="mt-1 h-5 w-5 flex-shrink-0 text-amber-500" />
                      <div>
                        <p className="font-semibold">{suggestion.career}</p>
                        <p className="text-sm text-muted-foreground">
                          {suggestion.reason}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-12 text-center">
                  <Sparkles className="h-8 w-8 text-muted-foreground/80" />
                  <p className="mt-4 text-muted-foreground">
                    Your suggested career paths will appear here.
                  </p>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button
                onClick={handleGenerateSuggestions}
                disabled={loading || !allQuestionsAnswered}
                className="w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Suggestions'
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
