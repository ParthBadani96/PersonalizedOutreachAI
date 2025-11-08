import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Mail, Users, Briefcase, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: analytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ['/api/analytics'],
  });

  const { data: campaigns, isLoading: campaignsLoading } = useQuery({
    queryKey: ['/api/campaigns'],
  });

  const { data: resumes } = useQuery({
    queryKey: ['/api/resumes'],
  });

  if (analyticsLoading || campaignsLoading) {
    return (
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-10 w-40" />
        </div>
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          {[1, 2, 3].map(i => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-3 w-32" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: "Total Campaigns",
      value: analytics?.totalCampaigns || 0,
      description: `${analytics?.activeCampaigns || 0} active`,
      icon: Briefcase,
      color: "text-blue-600",
    },
    {
      title: "Companies Targeted",
      value: analytics?.totalCompanies || 0,
      description: "Unique organizations",
      icon: Users,
      color: "text-purple-600",
    },
    {
      title: "Emails Sent",
      value: 0,
      description: "This month",
      icon: Mail,
      color: "text-green-600",
    },
  ];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome to OutreachIQ - Your AI-powered cold email platform
          </p>
        </div>
        <Link href="/campaigns/new">
          <Button size="lg" data-testid="button-new-campaign">
            <Plus className="mr-2 h-4 w-4" />
            New Campaign
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {(!resumes || resumes.length === 0) && (
        <Card className="border-2 border-dashed">
          <CardHeader>
            <CardTitle>Get Started</CardTitle>
            <CardDescription>
              Upload your resume to start creating personalized email campaigns
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/resumes">
              <Button data-testid="button-upload-resume">
                <Plus className="mr-2 h-4 w-4" />
                Upload Resume
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {campaigns && campaigns.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-4">Recent Campaigns</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {campaigns.slice(0, 6).map((campaign: any) => (
              <Link key={campaign.id} href={`/campaigns/${campaign.id}`}>
                <Card className="hover-elevate cursor-pointer" data-testid={`card-campaign-${campaign.id}`}>
                  <CardHeader>
                    <CardTitle className="text-lg">{campaign.jobTitle}</CardTitle>
                    <CardDescription>
                      {campaign.status}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <TrendingUp className="mr-1 h-4 w-4" />
                        Active
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
