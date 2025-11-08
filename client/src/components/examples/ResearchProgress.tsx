import { Linkedin, Github, Newspaper, TrendingUp } from 'lucide-react';
import ResearchProgress from '../ResearchProgress';

export default function ResearchProgressExample() {
  const sources = [
    { name: 'LinkedIn Profile', icon: Linkedin, status: 'completed' as const, findings: 8 },
    { name: 'Company LinkedIn', icon: TrendingUp, status: 'completed' as const, findings: 5 },
    { name: 'GitHub Activity', icon: Github, status: 'in-progress' as const },
    { name: 'Recent News', icon: Newspaper, status: 'pending' as const },
  ];

  return (
    <div className="max-w-2xl mx-auto p-8 bg-background">
      <h2 className="text-2xl font-semibold mb-6">Step 4: Deep Research</h2>
      <ResearchProgress
        prospectName="Brendan McFadden"
        sources={sources}
        overallProgress={65}
      />
    </div>
  );
}
