import { AnalyzeSkillsOutput } from '@/ai/flows/skill-matching';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface InterviewViewProps {
  result: AnalyzeSkillsOutput;
  jobDescription: string;
  onGoBack: () => void;
}

export function InterviewView({ result, jobDescription, onGoBack }: InterviewViewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Congratulations! You've been selected for an interview.</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4">Your resume score of {result.matchScore} for this role is excellent.</p>
        <p className="mb-4">Prepare for an interview focusing on the following aspects from the job description:</p>
        <pre className="bg-gray-100 p-4 rounded-md overflow-auto max-h-60 mb-4">
          {jobDescription}
        </pre>
        <Button onClick={onGoBack}>Go Back</Button>
      </CardContent>
    </Card>
  );
}
