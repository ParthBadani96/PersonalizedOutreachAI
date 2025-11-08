import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Send, Clock, CheckCircle2 } from "lucide-react";

interface SendEmailPanelProps {
  recipientName: string;
  recipientEmail: string;
  onSend?: () => void;
  onSchedule?: () => void;
  isSending?: boolean;
  hasSent?: boolean;
}

export default function SendEmailPanel({
  recipientName,
  recipientEmail,
  onSend,
  onSchedule,
  isSending = false,
  hasSent = false,
}: SendEmailPanelProps) {
  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Mail className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-1">Ready to Send</h3>
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-sm text-muted-foreground">To:</p>
              <Badge variant="secondary" data-testid="text-recipient-email">
                {recipientEmail}
              </Badge>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-md bg-muted/50 space-y-2">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-chart-2 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-foreground">
              Email personalized with {recipientName}'s recent activities
            </p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-chart-2 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-foreground">
              Subject line crafted for maximum impact
            </p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-chart-2 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-foreground">
              30-60-90 plan ready for follow-up
            </p>
          </div>
        </div>

        {!hasSent ? (
          <div className="flex gap-3">
            <Button
              onClick={onSend}
              disabled={isSending}
              className="flex-1"
              data-testid="button-send-email"
            >
              {isSending ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send via Gmail
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={onSchedule}
              disabled={isSending}
              data-testid="button-schedule-email"
            >
              <Clock className="w-4 h-4 mr-2" />
              Schedule
            </Button>
          </div>
        ) : (
          <div className="p-4 rounded-md bg-chart-2/10 border border-chart-2/20">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-chart-2" />
              <div>
                <p className="text-sm font-semibold text-foreground">Email sent successfully!</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Follow-up email with 30-60-90 plan ready to send in 3 days
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
