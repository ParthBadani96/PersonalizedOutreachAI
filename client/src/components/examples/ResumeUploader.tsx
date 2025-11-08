import { useState } from 'react';
import ResumeUploader from '../ResumeUploader';

export default function ResumeUploaderExample() {
  const [file, setFile] = useState<{ name: string; size: number } | null>(null);

  return (
    <div className="max-w-2xl mx-auto p-8 bg-background">
      <h2 className="text-2xl font-semibold mb-6">Step 1: Upload Resume</h2>
      <ResumeUploader
        uploadedFile={file}
        onFileSelect={(f) => {
          setFile({ name: f.name, size: f.size });
          console.log('File selected:', f.name);
        }}
        onRemove={() => {
          setFile(null);
          console.log('File removed');
        }}
      />
    </div>
  );
}
