import { useState } from "react";
import { Button } from "@/components/ui/button";
import StepperProgress from "@/components/StepperProgress";
import ResumeUploader from "@/components/ResumeUploader";
import JobDetailsForm, { type JobFormData } from "@/components/JobDetailsForm";
import ProspectCard, { type Prospect } from "@/components/ProspectCard";
import ResearchProgress, { type ResearchSource } from "@/components/ResearchProgress";
import EmailEditor from "@/components/EmailEditor";
import ThirtyNinetySixtyPreview from "@/components/ThirtyNinetySixtyPreview";
import SendEmailPanel from "@/components/SendEmailPanel";
import { Sparkles, ArrowLeft, ArrowRight } from "lucide-react";
import { Linkedin, Github, Newspaper, TrendingUp } from "lucide-react";

const steps = [
  { id: 1, title: "Upload Resume" },
  { id: 2, title: "Job Details" },
  { id: 3, title: "Find Decision Maker" },
  { id: 4, title: "Research" },
  { id: 5, title: "Generate Email" },
  { id: 6, title: "Review & Send" },
];

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [resumeFile, setResumeFile] = useState<{ name: string; size: number } | null>(null);
  const [jobData, setJobData] = useState<JobFormData | null>(null);
  const [selectedProspectId, setSelectedProspectId] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState(false);

  const mockProspects: Prospect[] = [
    {
      id: '1',
      name: 'Brendan McFadden',
      title: 'CEO & Co-Founder',
      company: 'Mercor',
      email: 'brendan@mercor.com',
      linkedinUrl: 'https://linkedin.com/in/brendan',
      relevanceScore: 95,
      insights: [
        'Recently raised $30M Series A, scaling from 200 to 1,000+ people',
        'Paying contractors $1.5M daily - 150x more than Uber at same stage',
        'Building fastest-growing company while ensuring AI doesn\'t harm humans',
      ],
      isSelected: selectedProspectId === '1',
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      title: 'VP of Customer Success',
      company: 'Mercor',
      email: 'sarah.j@mercor.com',
      linkedinUrl: 'https://linkedin.com/in/sarahj',
      relevanceScore: 88,
      insights: [
        'Leading CS team expansion, posted about hiring 5 new CSMs',
        'Previously scaled CS at Stripe from 50 to 500 customers',
        'Active on LinkedIn discussing customer retention strategies',
      ],
      isSelected: selectedProspectId === '2',
    },
  ];

  const researchSources: ResearchSource[] = [
    { name: 'LinkedIn Profile', icon: Linkedin, status: 'completed', findings: 8 },
    { name: 'Company LinkedIn', icon: TrendingUp, status: 'completed', findings: 5 },
    { name: 'GitHub Activity', icon: Github, status: 'completed', findings: 3 },
    { name: 'Recent News', icon: Newspaper, status: 'completed', findings: 4 },
  ];

  const selectedProspect = mockProspects.find(p => p.id === selectedProspectId);

  const canProgress = () => {
    if (currentStep === 0) return resumeFile !== null;
    if (currentStep === 1) return jobData !== null;
    if (currentStep === 2) return selectedProspectId !== null;
    return true;
  };

  const handleNext = () => {
    if (canProgress() && currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold">Cold Email Drafter</h1>
                <p className="text-xs text-muted-foreground">AI-powered personalized outreach</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <StepperProgress steps={steps} currentStep={currentStep} />

        <div className="mt-8">
          {currentStep === 0 && (
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-semibold mb-2">Upload Your Resume</h2>
              <p className="text-muted-foreground mb-6">
                We'll extract your experience, skills, and achievements to personalize your emails
              </p>
              <ResumeUploader
                uploadedFile={resumeFile}
                onFileSelect={(file) => {
                  setResumeFile({ name: file.name, size: file.size });
                  console.log('Resume uploaded:', file.name);
                }}
                onRemove={() => setResumeFile(null)}
              />
            </div>
          )}

          {currentStep === 1 && (
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-semibold mb-2">Enter Job Details</h2>
              <p className="text-muted-foreground mb-6">
                Provide information about the role and company you're targeting
              </p>
              <JobDetailsForm
                onSubmit={(data) => {
                  setJobData(data);
                  console.log('Job data submitted:', data);
                  handleNext();
                }}
              />
            </div>
          )}

          {currentStep === 2 && (
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-semibold mb-2">Select Decision Maker</h2>
              <p className="text-muted-foreground mb-6">
                We identified relevant decision-makers based on the role. Select who you'd like to contact.
              </p>
              <div className="space-y-4">
                {mockProspects.map((prospect) => (
                  <ProspectCard
                    key={prospect.id}
                    prospect={prospect}
                    onSelect={setSelectedProspectId}
                    onViewDetails={(id) => console.log('View details:', id)}
                  />
                ))}
              </div>
            </div>
          )}

          {currentStep === 3 && selectedProspect && (
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-semibold mb-2">Deep Research in Progress</h2>
              <p className="text-muted-foreground mb-6">
                Gathering personalization data from multiple sources
              </p>
              <ResearchProgress
                prospectName={selectedProspect.name}
                sources={researchSources}
                overallProgress={100}
              />
            </div>
          )}

          {currentStep === 4 && selectedProspect && (
            <div className="max-w-5xl mx-auto">
              <h2 className="text-2xl font-semibold mb-2">AI-Generated Email</h2>
              <p className="text-muted-foreground mb-6">
                Review and edit your personalized email before sending
              </p>
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <EmailEditor
                    subjectLine="I pay my contractors so much, Travis Kalanick just DMed me 'bro, chill'"
                    emailBody={`Hi ${selectedProspect.name.split(' ')[0]},

Being a 22-year-old dropout building the fastest-growing company ever is one thing, but paying contractors $1.5M daily when Uber paid $1M total and Airbnb paid $10M total at your stage is another level entirely.

Ensuring AI doesn't harm humans will never change but you're tackling that responsibility while scaling at breakneck speed. I'm reaching out because I want to help ${selectedProspect.company} scale its CS motion as you go from 200 to 1,000+ people while maintaining that 1600% NRR and zero churn.

At Freshworks, I managed $6M ARR across accounts like Coreweave and Thirty Madison, hit 130% quota quarterly with 115% NDR YoY, and cut churn from 5.1% to 1.7% as I won President's Club twice.

The companies hiring through ${selectedProspect.company} face the exact challenge I've helped customers solve: scaling operations without sacrificing quality. I expanded Thirty Madison from $10K to $132K ACV in 5 months by treating them like a partner and not a transaction.

Do you have time over the next week or two to learn more? Let me know what works and I'll send a calendar invite.

Best,
Parth`}
                    onRegenerate={() => console.log('Regenerating...')}
                    onPreview={() => console.log('Preview...')}
                  />
                </div>
                <div>
                  <ThirtyNinetySixtyPreview
                    roleName={jobData?.jobTitle || "Customer Success Manager"}
                    companyName={jobData?.companyName || selectedProspect.company}
                    onDownload={() => console.log('Download plan')}
                    onView={() => console.log('View plan')}
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 5 && selectedProspect && (
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-semibold mb-2">Review & Send</h2>
              <p className="text-muted-foreground mb-6">
                Your personalized email is ready to send via Gmail
              </p>
              <SendEmailPanel
                recipientName={selectedProspect.name}
                recipientEmail={selectedProspect.email || ''}
                hasSent={emailSent}
                onSend={() => {
                  console.log('Sending email...');
                  setTimeout(() => setEmailSent(true), 2000);
                }}
                onSchedule={() => console.log('Schedule email')}
              />
            </div>
          )}
        </div>

        {!emailSent && (
          <div className="flex justify-between max-w-5xl mx-auto mt-8">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={!canProgress() || currentStep === steps.length - 1}
              data-testid="button-next"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
