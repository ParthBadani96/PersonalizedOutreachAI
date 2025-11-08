import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Building2, Briefcase, MapPin } from "lucide-react";

interface JobDetailsFormProps {
  onSubmit?: (data: JobFormData) => void;
  initialData?: Partial<JobFormData>;
}

export interface JobFormData {
  companyName: string;
  companyWebsite: string;
  jobTitle: string;
  jobLocation: string;
  jobDescription: string;
  keyRequirements: string;
}

export default function JobDetailsForm({ onSubmit, initialData }: JobDetailsFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: JobFormData = {
      companyName: formData.get('companyName') as string,
      companyWebsite: formData.get('companyWebsite') as string,
      jobTitle: formData.get('jobTitle') as string,
      jobLocation: formData.get('jobLocation') as string,
      jobDescription: formData.get('jobDescription') as string,
      keyRequirements: formData.get('keyRequirements') as string,
    };
    onSubmit?.(data);
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="companyName" className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Company Name
            </Label>
            <Input
              id="companyName"
              name="companyName"
              placeholder="e.g., Mercor"
              defaultValue={initialData?.companyName}
              required
              data-testid="input-company-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyWebsite">Company Website</Label>
            <Input
              id="companyWebsite"
              name="companyWebsite"
              type="url"
              placeholder="https://company.com"
              defaultValue={initialData?.companyWebsite}
              data-testid="input-company-website"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="jobTitle" className="flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Job Title
            </Label>
            <Input
              id="jobTitle"
              name="jobTitle"
              placeholder="e.g., Customer Success Manager"
              defaultValue={initialData?.jobTitle}
              required
              data-testid="input-job-title"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="jobLocation" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Location
            </Label>
            <Input
              id="jobLocation"
              name="jobLocation"
              placeholder="e.g., San Francisco, CA / Remote"
              defaultValue={initialData?.jobLocation}
              data-testid="input-job-location"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="jobDescription">Job Description</Label>
          <Textarea
            id="jobDescription"
            name="jobDescription"
            placeholder="Paste the job description or key responsibilities..."
            rows={4}
            defaultValue={initialData?.jobDescription}
            className="resize-none"
            data-testid="input-job-description"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="keyRequirements">Key Requirements</Label>
          <Textarea
            id="keyRequirements"
            name="keyRequirements"
            placeholder="List key skills, experience, or qualifications required..."
            rows={3}
            defaultValue={initialData?.keyRequirements}
            className="resize-none"
            data-testid="input-key-requirements"
          />
        </div>

        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" data-testid="button-save-draft">
            Save as Draft
          </Button>
          <Button type="submit" data-testid="button-find-prospects">
            Find Decision Makers
          </Button>
        </div>
      </form>
    </Card>
  );
}
