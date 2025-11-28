import { Job } from "@/types/job";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

interface JobCardProps {
  job: Job;
}

export const JobCard = ({ job }: JobCardProps) => {
  return (
    <Card className="p-6 shadow-card hover:shadow-card-hover transition-all duration-300 border-border bg-card animate-fade-in">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-card-foreground">{job.title}</h3>
            {job.experience && (
              <Badge variant="secondary" className="text-sm">
                {job.experience}
              </Badge>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-card-foreground">Requirements:</h4>
          <ul className="space-y-2">
            {job.requirements.map((requirement, index) => (
              <li key={index} className="flex items-start gap-2 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">{requirement}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button 
          className="w-full mt-6 bg-hero-gradient hover:opacity-90 transition-opacity"
          size="lg"
          asChild
        >
          <a 
            href="https://mularcreditjobapplication.netlify.app/" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            Apply Now
          </a>
        </Button>
      </div>
    </Card>
  );
};
