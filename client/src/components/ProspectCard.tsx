import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Linkedin, Mail, TrendingUp, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Prospect {
  id: string;
  name: string;
  title: string;
  company: string;
  email?: string;
  linkedinUrl?: string;
  avatarUrl?: string;
  relevanceScore: number;
  recentActivity?: string[];
  insights?: string[];
  isSelected?: boolean;
}

interface ProspectCardProps {
  prospect: Prospect;
  onSelect?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

export default function ProspectCard({ prospect, onSelect, onViewDetails }: ProspectCardProps) {
  const initials = prospect.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const getRelevanceColor = (score: number) => {
    if (score >= 90) return "text-chart-2";
    if (score >= 75) return "text-primary";
    return "text-muted-foreground";
  };

  return (
    <Card
      className={cn(
        "p-6 transition-all hover-elevate cursor-pointer",
        prospect.isSelected && "border-primary bg-primary/5"
      )}
      onClick={() => onSelect?.(prospect.id)}
      data-testid={`card-prospect-${prospect.id}`}
    >
      <div className="flex items-start gap-4">
        <Avatar className="w-14 h-14 flex-shrink-0">
          <AvatarImage src={prospect.avatarUrl} alt={prospect.name} />
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate" data-testid={`text-prospect-name-${prospect.id}`}>
                {prospect.name}
              </h3>
              <p className="text-sm text-muted-foreground truncate">
                {prospect.title} at {prospect.company}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <TrendingUp className={cn("w-4 h-4", getRelevanceColor(prospect.relevanceScore))} />
              <span className={cn("text-sm font-semibold", getRelevanceColor(prospect.relevanceScore))}>
                {prospect.relevanceScore}%
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {prospect.email && (
              <Badge variant="secondary" className="text-xs">
                <Mail className="w-3 h-3 mr-1" />
                Email found
              </Badge>
            )}
            {prospect.linkedinUrl && (
              <Badge variant="secondary" className="text-xs">
                <Linkedin className="w-3 h-3 mr-1" />
                LinkedIn active
              </Badge>
            )}
          </div>

          {prospect.insights && prospect.insights.length > 0 && (
            <div className="space-y-1 mb-3">
              {prospect.insights.slice(0, 2).map((insight, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <Sparkles className="w-3 h-3 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground line-clamp-1">{insight}</p>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails?.(prospect.id);
              }}
              data-testid={`button-view-details-${prospect.id}`}
            >
              View Research
            </Button>
            {prospect.isSelected && (
              <Badge variant="default" className="px-3 py-1">Selected</Badge>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
