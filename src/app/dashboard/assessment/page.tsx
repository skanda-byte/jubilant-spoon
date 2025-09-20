import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AssessmentPage() {
  const assessmentQuestions = [
    {
      id: "q1",
      question: "What activities make you lose track of time?",
      prompt: "Think about hobbies, subjects in school, or even parts of a job you've had. What do you enjoy doing so much that hours feel like minutes?",
    },
    {
      id: "q2",
      question: "What are you naturally good at?",
      prompt: "Consider skills that come easily to you, even if you don't think of them as 'skills.' Are you good at organizing, explaining things, making people feel comfortable, or solving puzzles?",
    },
    {
      id: "q3",
      question: "If you could solve one problem in the world, what would it be?",
      prompt: "This can reveal your core values and passions. Think about what matters most to you, whether it's on a local or global scale.",
    },
    {
      id: "q4",
      question: "What kind of work environment do you prefer?",
      prompt: "Do you thrive in a collaborative team setting, or do you do your best work alone? Do you prefer a fast-paced, bustling environment or a quiet, focused one?",
    },
    {
        id: "q5",
        question: "What skills do you want to learn or improve?",
        prompt: "Think about what you'd like to be better at. This could be a technical skill (like coding), a creative skill (like design), or a soft skill (like public speaking).",
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Skills Self-Assessment</h1>
        <p className="text-muted-foreground">
          Take some time to reflect on your strengths and interests. Your answers are for you alone.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Reflection Questions</CardTitle>
          <CardDescription>Use the space below each question to jot down your thoughts.</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {assessmentQuestions.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger className="text-left font-semibold">{item.question}</AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <p className="text-muted-foreground">{item.prompt}</p>
                  <Textarea
                    placeholder="Your thoughts..."
                    className="min-h-[120px]"
                  />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
