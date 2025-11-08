import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle2, Linkedin, Github, Newspaper, TrendingUp } from "lucide-react";

export interface ResearchSource {
  name: string;
  icon: typeof Linkedin;
  status: 'pending' | 'in-progress' | 'completed';
  findings?: number;
}

interface ResearchProgressProps {
  prospectName: string;
  sources: ResearchSource[];
  overallProgress: number;
}

export default function ResearchProgress({ prospectName, sources, overallProgress }: ResearchProgressProps) {
  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold">Researching {prospectName}</h3>
            <Badge variant={overallProgress === 100 ? "default" : "secondary"}>
              {overallProgress}%
            </Badge>
          </div>
          <Progress value={overallProgress} className="h-2" data-testid="progress-research" />
        </div>

        <div className="space-y-3">
          {sources.map((source, idx) => {
            const Icon = source.icon;
            return (
              <div key={idx} className="flex items-center justify-between p-3 rounded-md bg-muted/50">
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm font-medium">{source.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  {source.status === 'completed' && source.findings !== undefined && (
                    <span className="text-xs text-muted-foreground">
                      {source.findings} insights
                    </span>
                  )}
                  {source.status === 'in-progress' && (
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  )}
                  {source.status === 'completed' && (
                    <CheckCircle2 className="w-4 h-4 text-chart-2" />
                  )}
                  {source.status === 'pending' && (
                    <div className="w-4 h-4 rounded-full border-2 border-border" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {overallProgress === 100 && (
          <div className="p-4 rounded-md bg-chart-2/10 border border-chart-2/20">
            <p className="text-sm text-foreground">
              <strong>Research complete!</strong> Found {sources.reduce((acc, s) => acc + (s.findings || 0), 0)} personalization points across all sources.
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
