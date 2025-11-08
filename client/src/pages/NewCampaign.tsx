import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import {
  Building2,
  FileText,
  Users,
  Search,
  Mail,
  Send,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const STEPS = [
  { id: 1, title: 'Select Resume', icon: FileText },
  { id: 2, title: 'Company & Role', icon: Building2 },
  { id: 3, title: 'Find Prospects', icon: Users },
  { id: 4, title: 'Research', icon: Search },
  { id: 5, title: 'Generate Emails', icon: Mail },
  { id: 6, title: 'Review & Send', icon: Send },
];

export default function NewCampaign() {
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    resumeId: '',
    companyName: '',
    companyWebsite: '',
    jobTitle: '',
    jobLocation: '',
    jobDescription: '',
    keyRequirements: '',
  });
  const [campaign, setCampaign] = useState<any>(null);
  const [prospects, setProspects] = useState<any[]>([]);
  const [selectedProspects, setSelectedProspects] = useState<string[]>([]);
  const [generatedEmails, setGeneratedEmails] = useState<any[]>([]);

  const { data: resumes } = useQuery({
    queryKey: ['/api/resumes'],
  });

  const createCompanyMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest('/api/companies', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },
  });

  const createCampaignMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest('/api/campaigns', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },
  });

  const findProspectsMutation = useMutation({
    mutationFn: async (campaignId: string) => {
      return apiRequest(`/api/campaigns/${campaignId}/find-prospects`, {
        method: 'POST',
      });
    },
  });

  const researchProspectMutation = useMutation({
    mutationFn: async (prospectId: string) => {
      return apiRequest(`/api/prospects/${prospectId}/research`, {
        method: 'POST',
      });
    },
  });

  const generateEmailMutation = useMutation({
    mutationFn: async (prospectId: string) => {
      return apiRequest(`/api/prospects/${prospectId}/generate-email`, {
        method: 'POST',
      });
    },
  });

  const sendEmailMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest('/api/emails', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },
  });

  const handleNext = async () => {
    if (currentStep === 1) {
      if (!formData.resumeId) {
        toast({
          title: "Resume required",
          description: "Please select a resume to continue.",
          variant: "destructive",
        });
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!formData.companyName || !formData.jobTitle) {
        toast({
          title: "Missing information",
          description: "Please fill in company name and job title.",
          variant: "destructive",
        });
        return;
      }

      try {
        const company = await createCompanyMutation.mutateAsync({
          name: formData.companyName,
          website: formData.companyWebsite,
        });

        const newCampaign = await createCampaignMutation.mutateAsync({
          companyId: company.id,
          resumeId: formData.resumeId,
          jobTitle: formData.jobTitle,
          jobLocation: formData.jobLocation,
          jobDescription: formData.jobDescription,
          keyRequirements: formData.keyRequirements,
        });

        setCampaign(newCampaign);
        setCurrentStep(3);
      } catch (error: any) {
        toast({
          title: "Error",
          description: "Failed to create campaign. Please try again.",
          variant: "destructive",
        });
      }
    } else if (currentStep === 3) {
      if (!campaign) return;

      try {
        const foundProspects = await findProspectsMutation.mutateAsync(campaign.id);
        setProspects(foundProspects);
        setSelectedProspects(foundProspects.map((p: any) => p.id));
        setCurrentStep(4);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to find prospects.",
          variant: "destructive",
        });
      }
    } else if (currentStep === 4) {
      if (selectedProspects.length === 0) {
        toast({
          title: "No prospects selected",
          description: "Please select at least one prospect.",
          variant: "destructive",
        });
        return;
      }

      try {
        for (const prospectId of selectedProspects) {
          await researchProspectMutation.mutateAsync(prospectId);
        }
        setCurrentStep(5);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to research prospects.",
          variant: "destructive",
        });
      }
    } else if (currentStep === 5) {
      try {
        const emails = [];
        for (const prospectId of selectedProspects) {
          const email = await generateEmailMutation.mutateAsync(prospectId);
          emails.push({ prospectId, ...email });
        }
        setGeneratedEmails(emails);
        setCurrentStep(6);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to generate emails.",
          variant: "destructive",
        });
      }
    } else if (currentStep === 6) {
      try {
        for (const email of generatedEmails) {
          await sendEmailMutation.mutateAsync({
            prospectId: email.prospectId,
            campaignId: campaign.id,
            subjectLine: email.subject,
            body: email.body,
            sendNow: true,
            senderEmail: 'you@example.com',
          });
        }

        toast({
          title: "Success!",
          description: `${generatedEmails.length} emails sent successfully.`,
        });

        queryClient.invalidateQueries({ queryKey: ['/api/campaigns'] });
        navigate(`/campaigns/${campaign.id}`);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to send emails.",
          variant: "destructive",
        });
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = (currentStep / STEPS.length) * 100;
  const isLoading =
    createCompanyMutation.isPending ||
    createCampaignMutation.isPending ||
    findProspectsMutation.isPending ||
    researchProspectMutation.isPending ||
    generateEmailMutation.isPending ||
    sendEmailMutation.isPending;

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Create New Campaign</h1>
        <p className="text-muted-foreground">
          Follow the steps to create a personalized email outreach campaign
        </p>
      </div>

      <div className="mb-8">
        <Progress value={progress} className="mb-4" />
        <div className="flex justify-between">
          {STEPS.map((step) => (
            <div
              key={step.id}
              className={`flex flex-col items-center ${
                step.id === currentStep
                  ? 'text-primary'
                  : step.id < currentStep
                  ? 'text-green-600'
                  : 'text-muted-foreground'
              }`}
            >
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 mb-2 ${
                  step.id === currentStep
                    ? 'border-primary bg-primary/10'
                    : step.id < currentStep
                    ? 'border-green-600 bg-green-600/10'
                    : 'border-muted'
                }`}
              >
                {step.id < currentStep ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <step.icon className="h-5 w-5" />
                )}
              </div>
              <span className="text-xs font-medium text-center">{step.title}</span>
            </div>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{STEPS[currentStep - 1].title}</CardTitle>
          <CardDescription>
            {currentStep === 1 && "Select the resume to use for this campaign"}
            {currentStep === 2 && "Enter details about the company and role"}
            {currentStep === 3 && "Find decision-makers at the company"}
            {currentStep === 4 && "Research prospects to personalize emails"}
            {currentStep === 5 && "Generate AI-powered personalized emails"}
            {currentStep === 6 && "Review emails before sending"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="resume">Resume</Label>
                {!resumes || resumes.length === 0 ? (
                  <div className="p-4 border-2 border-dashed rounded-lg text-center">
                    <p className="text-sm text-muted-foreground mb-2">No resumes found</p>
                    <Button variant="outline" onClick={() => navigate('/resumes')}>
                      Upload Resume
                    </Button>
                  </div>
                ) : (
                  <Select
                    value={formData.resumeId}
                    onValueChange={(value) => setFormData({ ...formData, resumeId: value })}
                  >
                    <SelectTrigger data-testid="select-resume">
                      <SelectValue placeholder="Select a resume" />
                    </SelectTrigger>
                    <SelectContent>
                      {resumes.map((resume: any) => (
                        <SelectItem key={resume.id} value={resume.id}>
                          {resume.fileName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name *</Label>
                  <Input
                    id="companyName"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="e.g., Mercor"
                    data-testid="input-company-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="companyWebsite">Company Website</Label>
                  <Input
                    id="companyWebsite"
                    value={formData.companyWebsite}
                    onChange={(e) => setFormData({ ...formData, companyWebsite: e.target.value })}
                    placeholder="e.g., https://mercor.com"
                    data-testid="input-company-website"
                  />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="jobTitle">Job Title *</Label>
                  <Input
                    id="jobTitle"
                    value={formData.jobTitle}
                    onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                    placeholder="e.g., Customer Success Manager"
                    data-testid="input-job-title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="jobLocation">Location</Label>
                  <Input
                    id="jobLocation"
                    value={formData.jobLocation}
                    onChange={(e) => setFormData({ ...formData, jobLocation: e.target.value })}
                    placeholder="e.g., Remote"
                    data-testid="input-job-location"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="jobDescription">Job Description</Label>
                <Textarea
                  id="jobDescription"
                  value={formData.jobDescription}
                  onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })}
                  placeholder="Paste the job description here..."
                  rows={6}
                  data-testid="textarea-job-description"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="keyRequirements">Key Requirements</Label>
                <Textarea
                  id="keyRequirements"
                  value={formData.keyRequirements}
                  onChange={(e) => setFormData({ ...formData, keyRequirements: e.target.value })}
                  placeholder="List key requirements or skills..."
                  rows={4}
                  data-testid="textarea-key-requirements"
                />
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="text-center py-8">
              {findProspectsMutation.isPending ? (
                <div>
                  <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
                  <p className="text-lg font-medium">Finding decision-makers...</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Searching LinkedIn and company pages
                  </p>
                </div>
              ) : (
                <div>
                  <Users className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <p className="text-lg font-medium">Ready to find prospects</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Click Next to discover decision-makers at {formData.companyName}
                  </p>
                </div>
              )}
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-4">
              {researchProspectMutation.isPending ? (
                <div className="text-center py-8">
                  <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
                  <p className="text-lg font-medium">Researching prospects...</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Gathering LinkedIn activity, social media, and news
                  </p>
                </div>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground">
                    Select prospects to research and send emails to:
                  </p>
                  {prospects.map((prospect) => (
                    <div
                      key={prospect.id}
                      className="flex items-start space-x-3 p-4 border rounded-lg"
                    >
                      <Checkbox
                        checked={selectedProspects.includes(prospect.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedProspects([...selectedProspects, prospect.id]);
                          } else {
                            setSelectedProspects(selectedProspects.filter(id => id !== prospect.id));
                          }
                        }}
                        data-testid={`checkbox-prospect-${prospect.id}`}
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{prospect.name}</h4>
                          <Badge variant="outline">{prospect.relevanceScore}% match</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{prospect.title}</p>
                        {prospect.email && (
                          <p className="text-xs text-muted-foreground mt-1">{prospect.email}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}

          {currentStep === 5 && (
            <div className="text-center py-8">
              {generateEmailMutation.isPending ? (
                <div>
                  <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
                  <p className="text-lg font-medium">Generating personalized emails...</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Crafting human, research-driven emails using AI
                  </p>
                </div>
              ) : (
                <div>
                  <Mail className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <p className="text-lg font-medium">Ready to generate emails</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {selectedProspects.length} personalized {selectedProspects.length === 1 ? 'email' : 'emails'} will be created
                  </p>
                </div>
              )}
            </div>
          )}

          {currentStep === 6 && (
            <div className="space-y-6">
              {generatedEmails.map((email, index) => {
                const prospect = prospects.find(p => p.id === email.prospectId);
                return (
                  <div key={email.prospectId} className="space-y-3">
                    {index > 0 && <Separator />}
                    <div>
                      <h4 className="font-medium">{prospect?.name}</h4>
                      <p className="text-sm text-muted-foreground">{prospect?.title}</p>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-xs">Subject</Label>
                        <p className="text-sm font-medium mt-1">{email.subject}</p>
                      </div>
                      <div>
                        <Label className="text-xs">Body</Label>
                        <div className="mt-1 p-3 bg-muted rounded-lg text-sm whitespace-pre-wrap">
                          {email.body}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-between mt-6">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 1 || isLoading}
          data-testid="button-back"
        >
          Back
        </Button>
        <Button
          onClick={handleNext}
          disabled={isLoading}
          data-testid="button-next"
        >
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {currentStep === 6 ? 'Send Emails' : 'Next'}
        </Button>
      </div>
    </div>
  );
}
