import { Upload, FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface ResumeUploaderProps {
  onFileSelect?: (file: File) => void;
  uploadedFile?: { name: string; size: number } | null;
  onRemove?: () => void;
}

export default function ResumeUploader({ onFileSelect, uploadedFile, onRemove }: ResumeUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === "application/pdf") {
      onFileSelect?.(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect?.(file);
    }
  };

  const formatFileSize = (bytes: number) => {
    return (bytes / 1024).toFixed(1) + " KB";
  };

  return (
    <div className="space-y-4">
      {!uploadedFile ? (
        <Card
          className={cn(
            "border-2 border-dashed transition-colors cursor-pointer hover-elevate",
            isDragging && "border-primary bg-primary/5"
          )}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          data-testid="dropzone-resume"
        >
          <label className="cursor-pointer block p-12">
            <input
              type="file"
              className="hidden"
              accept=".pdf"
              onChange={handleFileInput}
              data-testid="input-resume-file"
            />
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Upload Your Resume</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Drag and drop your PDF resume here, or click to browse
                </p>
              </div>
              <Button type="button" variant="outline" data-testid="button-browse-resume">
                Browse Files
              </Button>
              <p className="text-xs text-muted-foreground">Supported format: PDF (Max 10MB)</p>
            </div>
          </label>
        </Card>
      ) : (
        <Card className="p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate" data-testid="text-resume-name">
                  {uploadedFile.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {formatFileSize(uploadedFile.size)}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onRemove}
              data-testid="button-remove-resume"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
