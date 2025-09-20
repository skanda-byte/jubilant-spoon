import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, ClipboardCheck, MessageSquare, School, User } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const features = [
    {
      title: "Build Your Profile",
      description: "Get personalized career and college recommendations.",
      href: "/dashboard/profile",
      icon: <User className="size-8 text-primary" />,
    },
    {
      title: "Find a College",
      description: "Search for colleges that match your interests.",
      href: "/dashboard/colleges",
      icon: <School className="size-8 text-primary" />,
    },
    {
      title: "Self-Assessment",
      description: "Discover your strengths and career interests.",
      href: "/dashboard/assessment",
      icon: <ClipboardCheck className="size-8 text-primary" />,
    },
    {
      title: "Career Chatbot",
      description: "Get instant answers to your career questions.",
      href: "/dashboard/chatbot",
      icon: <MessageSquare className="size-8 text-primary" />,
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Welcome to Career Compass</h1>
        <p className="text-muted-foreground">Your personal guide to a bright future. Let's get started.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {features.map((feature) => (
          <Card key={feature.title} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center gap-4">
              {feature.icon}
              <div className="flex flex-col">
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" className="w-full">
                <Link href={feature.href}>
                  Go to {feature.title} <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
