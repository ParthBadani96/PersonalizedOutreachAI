import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Eye } from "lucide-react";

interface ThirtyNinetySixtyPreviewProps {
  roleName: string;
  companyName: string;
  onDownload?: () => void;
  onView?: () => void;
}

export default function ThirtyNinetySixtyPreview({
  roleName,
  companyName,
  onDownload,
  onView,
}: ThirtyNinetySixtyPreviewProps) {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
            <FileText className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-foreground mb-1">
              30-60-90 Day Plan
            </h3>
            <p className="text-sm text-muted-foreground">
              Customized {roleName} plan for {companyName}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-md bg-muted/50 space-y-3">
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">0-30 DAYS</p>
            <p className="text-sm text-foreground">
              Platform onboarding, stakeholder mapping, process documentation
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">30-60 DAYS</p>
            <p className="text-sm text-foreground">
              Quick wins implementation, cross-team collaboration, early impact metrics
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">60-90 DAYS</p>
            <p className="text-sm text-foreground">
              Strategic initiatives, process optimization, scalable framework development
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={onView}
            className="flex-1"
            data-testid="button-view-plan"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Full Plan
          </Button>
          <Button
            variant="outline"
            onClick={onDownload}
            className="flex-1"
            data-testid="button-download-plan"
          >
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>

        <p className="text-xs text-muted-foreground text-center">
          This plan will be included in your follow-up email
        </p>
      </div>
    </Card>
  );
}
