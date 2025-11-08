import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, RefreshCw, Eye } from "lucide-react";
import { useState } from "react";

interface EmailEditorProps {
  subjectLine?: string;
  emailBody?: string;
  onSubjectChange?: (subject: string) => void;
  onBodyChange?: (body: string) => void;
  onRegenerate?: () => void;
  onPreview?: () => void;
  isGenerating?: boolean;
}

export default function EmailEditor({
  subjectLine = "",
  emailBody = "",
  onSubjectChange,
  onBodyChange,
  onRegenerate,
  onPreview,
  isGenerating = false,
}: EmailEditorProps) {
  const [subject, setSubject] = useState(subjectLine);
  const [body, setBody] = useState(emailBody);

  const handleSubjectChange = (value: string) => {
    setSubject(value);
    onSubjectChange?.(value);
  };

  const handleBodyChange = (value: string) => {
    setBody(value);
    onBodyChange?.(value);
  };

  const subjectLength = subject.length;
  const bodyWordCount = body.trim().split(/\s+/).filter(Boolean).length;

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">AI-Generated Email</h3>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onRegenerate}
              disabled={isGenerating}
              data-testid="button-regenerate-email"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Regenerate
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onPreview}
              data-testid="button-preview-email"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="subject">Subject Line</Label>
            <Badge variant={subjectLength > 60 ? "destructive" : "secondary"} className="text-xs">
              {subjectLength} chars
            </Badge>
          </div>
          <Input
            id="subject"
            value={subject}
            onChange={(e) => handleSubjectChange(e.target.value)}
            placeholder="Enter subject line..."
            className="font-medium"
            data-testid="input-email-subject"
          />
          <p className="text-xs text-muted-foreground">
            Pro tip: Keep it under 60 characters for best mobile visibility
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="body">Email Body</Label>
            <Badge variant="secondary" className="text-xs">
              {bodyWordCount} words
            </Badge>
          </div>
          <Textarea
            id="body"
            value={body}
            onChange={(e) => handleBodyChange(e.target.value)}
            placeholder="Your email content will appear here..."
            rows={16}
            className="font-sans text-sm leading-relaxed resize-none"
            data-testid="input-email-body"
          />
          <p className="text-xs text-muted-foreground">
            Edit the email to personalize further or use it as-is
          </p>
        </div>

        {isGenerating && (
          <div className="p-4 rounded-md bg-primary/10 border border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <p className="text-sm text-foreground">
                AI is crafting your personalized email...
              </p>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
