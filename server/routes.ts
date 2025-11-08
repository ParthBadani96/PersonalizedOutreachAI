import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { parseResume } from "./services/resumeParser";
import { researchProspect, findDecisionMakers } from "./services/webScraper";
import { generatePersonalizedEmail, generateFollowUpEmail, generate306090Plan } from "./services/emailGenerator";
import { sendEmail, createCanSpamCompliantBody } from "./services/gmailService";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Resume routes
  app.post("/api/resumes", upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const extractedData = await parseResume(req.file.buffer);
      const resume = await storage.createResume({
        fileName: req.file.originalname,
        fileSize: req.file.size,
        extractedData,
      });

      res.json(resume);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/resumes", async (req, res) => {
    try {
      const resumes = await storage.getAllResumes();
      res.json(resumes);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/resumes/:id", async (req, res) => {
    try {
      const resume = await storage.getResume(req.params.id);
      if (!resume) {
        return res.status(404).json({ error: "Resume not found" });
      }
      res.json(resume);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/resumes/:id", async (req, res) => {
    try {
      await storage.deleteResume(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Company routes
  app.post("/api/companies", async (req, res) => {
    try {
      const company = await storage.createCompany(req.body);
      res.json(company);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/companies", async (req, res) => {
    try {
      const companies = await storage.getAllCompanies();
      res.json(companies);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Campaign routes
  app.post("/api/campaigns", async (req, res) => {
    try {
      const campaign = await storage.createCampaign(req.body);
      res.json(campaign);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/campaigns", async (req, res) => {
    try {
      const campaigns = await storage.getAllCampaigns();
      res.json(campaigns);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/campaigns/:id", async (req, res) => {
    try {
      const campaign = await storage.getCampaign(req.params.id);
      if (!campaign) {
        return res.status(404).json({ error: "Campaign not found" });
      }
      res.json(campaign);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Find decision makers for a campaign
  app.post("/api/campaigns/:id/find-prospects", async (req, res) => {
    try {
      const campaign = await storage.getCampaign(req.params.id);
      if (!campaign) {
        return res.status(404).json({ error: "Campaign not found" });
      }

      const company = await storage.getCompany(campaign.companyId);
      if (!company) {
        return res.status(404).json({ error: "Company not found" });
      }

      const decisionMakers = await findDecisionMakers(
        company.name,
        company.website || '',
        campaign.jobTitle
      );

      // Create prospect records
      const prospects = await Promise.all(
        decisionMakers.map(dm => 
          storage.createProspect({
            campaignId: campaign.id,
            name: dm.name,
            title: dm.title,
            email: dm.email,
            linkedinUrl: dm.linkedinUrl,
            relevanceScore: dm.relevanceScore,
            researchData: null,
          })
        )
      );

      res.json(prospects);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Prospect routes
  app.get("/api/prospects/:id", async (req, res) => {
    try {
      const prospect = await storage.getProspect(req.params.id);
      if (!prospect) {
        return res.status(404).json({ error: "Prospect not found" });
      }
      res.json(prospect);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/campaigns/:id/prospects", async (req, res) => {
    try {
      const prospects = await storage.getProspectsByCampaign(req.params.id);
      res.json(prospects);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Research prospect
  app.post("/api/prospects/:id/research", async (req, res) => {
    try {
      const prospect = await storage.getProspect(req.params.id);
      if (!prospect) {
        return res.status(404).json({ error: "Prospect not found" });
      }

      const campaign = await storage.getCampaign(prospect.campaignId);
      if (!campaign) {
        return res.status(404).json({ error: "Campaign not found" });
      }

      const company = await storage.getCompany(campaign.companyId);
      if (!company) {
        return res.status(404).json({ error: "Company not found" });
      }

      const researchData = await researchProspect(
        prospect.name,
        prospect.linkedinUrl || undefined,
        company.name
      );

      await storage.updateProspectResearch(prospect.id, researchData);

      res.json({ success: true, researchData });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Generate email for prospect
  app.post("/api/prospects/:id/generate-email", async (req, res) => {
    try {
      const prospect = await storage.getProspect(req.params.id);
      if (!prospect) {
        return res.status(404).json({ error: "Prospect not found" });
      }

      const campaign = await storage.getCampaign(prospect.campaignId);
      if (!campaign) {
        return res.status(404).json({ error: "Campaign not found" });
      }

      const company = await storage.getCompany(campaign.companyId);
      const resume = await storage.getResume(campaign.resumeId);
      
      if (!company || !resume) {
        return res.status(404).json({ error: "Company or resume not found" });
      }

      const email = await generatePersonalizedEmail({
        prospectName: prospect.name,
        prospectTitle: prospect.title,
        companyName: company.name,
        researchData: prospect.researchData,
        resumeData: resume.extractedData,
        jobTitle: campaign.jobTitle,
        jobDescription: campaign.jobDescription || undefined,
      });

      res.json(email);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Generate 30-60-90 plan
  app.post("/api/campaigns/:id/generate-plan", async (req, res) => {
    try {
      const campaign = await storage.getCampaign(req.params.id);
      if (!campaign) {
        return res.status(404).json({ error: "Campaign not found" });
      }

      const company = await storage.getCompany(campaign.companyId);
      const resume = await storage.getResume(campaign.resumeId);
      
      if (!company || !resume) {
        return res.status(404).json({ error: "Company or resume not found" });
      }

      const plan = await generate306090Plan(
        campaign.jobTitle,
        company.name,
        resume.extractedData
      );

      res.json({ plan });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Email routes
  app.post("/api/emails", async (req, res) => {
    try {
      const { prospectId, campaignId, subjectLine, body, sendNow } = req.body;

      const email = await storage.createEmail({
        prospectId,
        campaignId,
        subjectLine,
        body,
        sentAt: sendNow ? new Date() : null,
      });

      if (sendNow) {
        const prospect = await storage.getProspect(prospectId);
        if (prospect?.email) {
          const result = await sendEmail({
            to: prospect.email,
            subject: subjectLine,
            body: createCanSpamCompliantBody(body, req.body.senderEmail || 'you@example.com'),
          });

          if (!result.success) {
            return res.status(500).json({ error: result.error });
          }
        }

        // Schedule follow-up for 2 days later
        const scheduledFor = new Date();
        scheduledFor.setDate(scheduledFor.getDate() + 2);

        const followUpEmail = await generateFollowUpEmail(
          { subject: subjectLine, body },
          prospect?.name || '',
          2
        );

        await storage.createFollowUp({
          emailId: email.id,
          prospectId,
          scheduledFor,
          subjectLine: followUpEmail.subject,
          body: followUpEmail.body,
          sentAt: null,
        });
      }

      res.json(email);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/campaigns/:id/emails", async (req, res) => {
    try {
      const emails = await storage.getEmailsByCampaign(req.params.id);
      res.json(emails);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Follow-up routes
  app.get("/api/follow-ups/pending", async (req, res) => {
    try {
      const followUps = await storage.getPendingFollowUps();
      res.json(followUps);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/follow-ups/:id/send", async (req, res) => {
    try {
      const followUp = await storage.getFollowUp(req.params.id);
      if (!followUp) {
        return res.status(404).json({ error: "Follow-up not found" });
      }

      const prospect = await storage.getProspect(followUp.prospectId);
      if (!prospect?.email) {
        return res.status(400).json({ error: "Prospect email not found" });
      }

      const result = await sendEmail({
        to: prospect.email,
        subject: followUp.subjectLine,
        body: createCanSpamCompliantBody(followUp.body, req.body.senderEmail || 'you@example.com'),
      });

      if (!result.success) {
        return res.status(500).json({ error: result.error });
      }

      await storage.updateFollowUpStatus(followUp.id, 'sent', new Date());
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Outcomes routes
  app.post("/api/outcomes", async (req, res) => {
    try {
      const outcome = await storage.createOutcome(req.body);
      res.json(outcome);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/campaigns/:id/outcomes", async (req, res) => {
    try {
      const outcomes = await storage.getOutcomesByCampaign(req.params.id);
      res.json(outcomes);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Analytics/Dashboard route
  app.get("/api/analytics", async (req, res) => {
    try {
      const campaigns = await storage.getAllCampaigns();
      const companies = await storage.getAllCompanies();
      
      const stats = {
        totalCampaigns: campaigns.length,
        totalCompanies: companies.length,
        activeCampaigns: campaigns.filter(c => c.status === 'active').length,
      };

      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
