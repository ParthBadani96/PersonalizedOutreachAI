import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Mail, Target, TrendingUp } from "lucide-react";

export default function CampaignDetail() {
  const params = useParams();
  const { id } = params as { id: string };

  const { data: campaign, isLoading: campaignLoading } = useQuery({
    queryKey: ['/api/campaigns', id],
  });

  const { data: prospects } = useQuery({
    queryKey: ['/api/campaigns', id, 'prospects'],
  });

  const { data: emails } = useQuery({
    queryKey: ['/api/campaigns', id, 'emails'],
  });

  const { data: outcomes } = useQuery({
    queryKey: ['/api/campaigns', id, 'outcomes'],
  });

  if (campaignLoading) {
    return (
      <div className="p-8">
        <Skeleton className="h-8 w-64 mb-4" />
        <Skeleton className="h-4 w-96 mb-8" />
        <div className="grid gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map(i => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-4 w-20" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-12" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!campaign) {
    return <div className="p-8">Campaign not found</div>;
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold">{campaign.jobTitle}</h1>
          <Badge variant={campaign.status === 'active' ? 'default' : 'secondary'}>
            {campaign.status}
          </Badge>
        </div>
        <p className="text-muted-foreground">{campaign.jobLocation || 'Remote'}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Prospects</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{prospects?.length || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Emails Sent</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{emails?.length || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Responses</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {emails?.filter((e: any) => e.replied).length || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outcomes</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{outcomes?.length || 0}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="prospects">
        <TabsList>
          <TabsTrigger value="prospects" data-testid="tab-prospects">Prospects</TabsTrigger>
          <TabsTrigger value="emails" data-testid="tab-emails">Emails</TabsTrigger>
          <TabsTrigger value="outcomes" data-testid="tab-outcomes">Outcomes</TabsTrigger>
        </TabsList>

        <TabsContent value="prospects" className="mt-6">
          {(!prospects || prospects.length === 0) ? (
            <Card className="border-2 border-dashed">
              <CardHeader>
                <CardTitle>No prospects yet</CardTitle>
                <CardDescription>
                  Start by finding decision-makers for this role
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button data-testid="button-find-prospects">
                  Find Prospects
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {prospects.map((prospect: any) => (
                <Card key={prospect.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{prospect.name}</CardTitle>
                        <CardDescription>{prospect.title}</CardDescription>
                      </div>
                      <Badge variant="outline">{prospect.relevanceScore}% match</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{prospect.email || 'Email not found'}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="emails" className="mt-6">
          {(!emails || emails.length === 0) ? (
            <Card className="border-2 border-dashed">
              <CardHeader>
                <CardTitle>No emails sent yet</CardTitle>
                <CardDescription>
                  Generate and send personalized emails to your prospects
                </CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <div className="grid gap-4">
              {emails.map((email: any) => (
                <Card key={email.id}>
                  <CardHeader>
                    <CardTitle className="text-lg">{email.subjectLine}</CardTitle>
                    <CardDescription>
                      {email.sentAt ? `Sent ${new Date(email.sentAt).toLocaleString()}` : 'Draft'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      {email.opened && <Badge variant="secondary">Opened</Badge>}
                      {email.clicked && <Badge variant="secondary">Clicked</Badge>}
                      {email.replied && <Badge>Replied</Badge>}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="outcomes" className="mt-6">
          {(!outcomes || outcomes.length === 0) ? (
            <Card className="border-2 border-dashed">
              <CardHeader>
                <CardTitle>No outcomes tracked yet</CardTitle>
                <CardDescription>
                  Track interviews, calls, and coffee chats here
                </CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <div className="grid gap-4">
              {outcomes.map((outcome: any) => (
                <Card key={outcome.id}>
                  <CardHeader>
                    <CardTitle className="text-lg capitalize">{outcome.outcomeType.replace('_', ' ')}</CardTitle>
                    <CardDescription>
                      {outcome.scheduledFor ? new Date(outcome.scheduledFor).toLocaleString() : 'Not scheduled'}
                    </CardDescription>
                  </CardHeader>
                  {outcome.notes && (
                    <CardContent>
                      <p className="text-sm">{outcome.notes}</p>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
