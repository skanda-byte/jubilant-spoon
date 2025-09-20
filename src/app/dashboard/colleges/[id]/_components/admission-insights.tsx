"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getAdmissionInsightsAction } from "@/lib/actions";
import { Loader2, Lightbulb, ShieldAlert } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { AdmissionInsightsOutput } from "@/ai/flows/ai-driven-admission-insights";

type AdmissionInsightsProps = {
  reviews: string;
};

export default function AdmissionInsights({ reviews }: AdmissionInsightsProps) {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<AdmissionInsightsOutput | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setLoading(true);
    setInsights(null);
    const result = await getAdmissionInsightsAction(reviews);
    if (result.error) {
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      });
    } else if (result.data) {
      setInsights(result.data);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      {!insights && (
        <div className="flex flex-col items-center justify-center gap-4 text-center">
            <p className="text-muted-foreground">Click the button to generate AI insights about this college's admission process and campus culture.</p>
            <Button onClick={handleGenerate} disabled={loading}>
                {loading ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                </>
                ) : (
                "Generate Insights"
                )}
            </Button>
        </div>
      )}

      {insights && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2">
              <ShieldAlert className="text-amber-500" />
              Admission Challenges
            </h3>
            <p className="text-muted-foreground">{insights.admissionChallenges}</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2">
              <Lightbulb className="text-sky-500" />
              Campus Culture
            </h3>
            <p className="text-muted-foreground">{insights.campusCulture}</p>
          </div>
        </div>
      )}
    </div>
  );
}
