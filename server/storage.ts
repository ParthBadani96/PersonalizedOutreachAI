import {
  type Resume, type InsertResume,
  type Company, type InsertCompany,
  type Campaign, type InsertCampaign,
  type Prospect, type InsertProspect,
  type Email, type InsertEmail,
  type FollowUp, type InsertFollowUp,
  type Attachment, type InsertAttachment,
  type Outcome, type InsertOutcome,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Resumes
  createResume(resume: InsertResume): Promise<Resume>;
  getResume(id: string): Promise<Resume | undefined>;
  getAllResumes(): Promise<Resume[]>;
  deleteResume(id: string): Promise<void>;

  // Companies
  createCompany(company: InsertCompany): Promise<Company>;
  getCompany(id: string): Promise<Company | undefined>;
  getAllCompanies(): Promise<Company[]>;
  
  // Campaigns
  createCampaign(campaign: InsertCampaign): Promise<Campaign>;
  getCampaign(id: string): Promise<Campaign | undefined>;
  getCampaignsByCompany(companyId: string): Promise<Campaign[]>;
  getAllCampaigns(): Promise<Campaign[]>;
  updateCampaignStatus(id: string, status: string): Promise<void>;
  
  // Prospects
  createProspect(prospect: InsertProspect): Promise<Prospect>;
  getProspect(id: string): Promise<Prospect | undefined>;
  getProspectsByCampaign(campaignId: string): Promise<Prospect[]>;
  updateProspectResearch(id: string, researchData: any): Promise<void>;
  
  // Emails
  createEmail(email: InsertEmail): Promise<Email>;
  getEmail(id: string): Promise<Email | undefined>;
  getEmailsByProspect(prospectId: string): Promise<Email[]>;
  getEmailsByCampaign(campaignId: string): Promise<Email[]>;
  updateEmailTracking(id: string, updates: Partial<Pick<Email, 'opened' | 'clicked' | 'replied'>>): Promise<void>;
  
  // Follow-ups
  createFollowUp(followUp: InsertFollowUp): Promise<FollowUp>;
  getFollowUp(id: string): Promise<FollowUp | undefined>;
  getPendingFollowUps(): Promise<FollowUp[]>;
  updateFollowUpStatus(id: string, status: string, sentAt?: Date): Promise<void>;
  
  // Attachments
  createAttachment(attachment: InsertAttachment): Promise<Attachment>;
  getAttachmentsByEmail(emailId: string): Promise<Attachment[]>;
  
  // Outcomes
  createOutcome(outcome: InsertOutcome): Promise<Outcome>;
  getOutcomesByProspect(prospectId: string): Promise<Outcome[]>;
  getOutcomesByCampaign(campaignId: string): Promise<Outcome[]>;
}

export class MemStorage implements IStorage {
  private resumes: Map<string, Resume> = new Map();
  private companies: Map<string, Company> = new Map();
  private campaigns: Map<string, Campaign> = new Map();
  private prospects: Map<string, Prospect> = new Map();
  private emails: Map<string, Email> = new Map();
  private followUps: Map<string, FollowUp> = new Map();
  private attachments: Map<string, Attachment> = new Map();
  private outcomes: Map<string, Outcome> = new Map();

  // Resumes
  async createResume(insertResume: InsertResume): Promise<Resume> {
    const id = randomUUID();
    const resume: Resume = { 
      ...insertResume, 
      id,
      uploadedAt: new Date()
    };
    this.resumes.set(id, resume);
    return resume;
  }

  async getResume(id: string): Promise<Resume | undefined> {
    return this.resumes.get(id);
  }

  async getAllResumes(): Promise<Resume[]> {
    return Array.from(this.resumes.values());
  }

  async deleteResume(id: string): Promise<void> {
    this.resumes.delete(id);
  }

  // Companies
  async createCompany(insertCompany: InsertCompany): Promise<Company> {
    const id = randomUUID();
    const company: Company = {
      id,
      name: insertCompany.name,
      website: insertCompany.website ?? null,
      industry: insertCompany.industry ?? null,
      size: insertCompany.size ?? null,
      linkedinUrl: insertCompany.linkedinUrl ?? null,
      createdAt: new Date()
    };
    this.companies.set(id, company);
    return company;
  }

  async getCompany(id: string): Promise<Company | undefined> {
    return this.companies.get(id);
  }

  async getAllCompanies(): Promise<Company[]> {
    return Array.from(this.companies.values());
  }

  // Campaigns
  async createCampaign(insertCampaign: InsertCampaign): Promise<Campaign> {
    const id = randomUUID();
    const campaign: Campaign = {
      id,
      companyId: insertCampaign.companyId,
      resumeId: insertCampaign.resumeId,
      jobTitle: insertCampaign.jobTitle,
      jobLocation: insertCampaign.jobLocation ?? null,
      jobDescription: insertCampaign.jobDescription ?? null,
      keyRequirements: insertCampaign.keyRequirements ?? null,
      status: 'active',
      createdAt: new Date()
    };
    this.campaigns.set(id, campaign);
    return campaign;
  }

  async getCampaign(id: string): Promise<Campaign | undefined> {
    return this.campaigns.get(id);
  }

  async getCampaignsByCompany(companyId: string): Promise<Campaign[]> {
    return Array.from(this.campaigns.values()).filter(c => c.companyId === companyId);
  }

  async getAllCampaigns(): Promise<Campaign[]> {
    return Array.from(this.campaigns.values());
  }

  async updateCampaignStatus(id: string, status: string): Promise<void> {
    const campaign = this.campaigns.get(id);
    if (campaign) {
      campaign.status = status;
      this.campaigns.set(id, campaign);
    }
  }

  // Prospects
  async createProspect(insertProspect: InsertProspect): Promise<Prospect> {
    const id = randomUUID();
    const prospect: Prospect = {
      id,
      campaignId: insertProspect.campaignId,
      name: insertProspect.name,
      title: insertProspect.title,
      email: insertProspect.email ?? null,
      linkedinUrl: insertProspect.linkedinUrl ?? null,
      relevanceScore: insertProspect.relevanceScore ?? 0,
      researchData: insertProspect.researchData ?? null,
      createdAt: new Date()
    };
    this.prospects.set(id, prospect);
    return prospect;
  }

  async getProspect(id: string): Promise<Prospect | undefined> {
    return this.prospects.get(id);
  }

  async getProspectsByCampaign(campaignId: string): Promise<Prospect[]> {
    return Array.from(this.prospects.values()).filter(p => p.campaignId === campaignId);
  }

  async updateProspectResearch(id: string, researchData: any): Promise<void> {
    const prospect = this.prospects.get(id);
    if (prospect) {
      prospect.researchData = researchData;
      this.prospects.set(id, prospect);
    }
  }

  // Emails
  async createEmail(insertEmail: InsertEmail): Promise<Email> {
    const id = randomUUID();
    const email: Email = {
      id,
      prospectId: insertEmail.prospectId,
      campaignId: insertEmail.campaignId,
      subjectLine: insertEmail.subjectLine,
      body: insertEmail.body,
      sentAt: insertEmail.sentAt ?? null,
      opened: false,
      clicked: false,
      replied: false,
      createdAt: new Date()
    };
    this.emails.set(id, email);
    return email;
  }

  async getEmail(id: string): Promise<Email | undefined> {
    return this.emails.get(id);
  }

  async getEmailsByProspect(prospectId: string): Promise<Email[]> {
    return Array.from(this.emails.values()).filter(e => e.prospectId === prospectId);
  }

  async getEmailsByCampaign(campaignId: string): Promise<Email[]> {
    return Array.from(this.emails.values()).filter(e => e.campaignId === campaignId);
  }

  async updateEmailTracking(id: string, updates: Partial<Pick<Email, 'opened' | 'clicked' | 'replied'>>): Promise<void> {
    const email = this.emails.get(id);
    if (email) {
      Object.assign(email, updates);
      this.emails.set(id, email);
    }
  }

  // Follow-ups
  async createFollowUp(insertFollowUp: InsertFollowUp): Promise<FollowUp> {
    const id = randomUUID();
    const followUp: FollowUp = {
      id,
      emailId: insertFollowUp.emailId,
      prospectId: insertFollowUp.prospectId,
      scheduledFor: insertFollowUp.scheduledFor,
      subjectLine: insertFollowUp.subjectLine,
      body: insertFollowUp.body,
      sentAt: insertFollowUp.sentAt ?? null,
      status: 'pending',
      createdAt: new Date()
    };
    this.followUps.set(id, followUp);
    return followUp;
  }

  async getFollowUp(id: string): Promise<FollowUp | undefined> {
    return this.followUps.get(id);
  }

  async getPendingFollowUps(): Promise<FollowUp[]> {
    const now = new Date();
    return Array.from(this.followUps.values()).filter(
      f => f.status === 'pending' && f.scheduledFor <= now
    );
  }

  async updateFollowUpStatus(id: string, status: string, sentAt?: Date): Promise<void> {
    const followUp = this.followUps.get(id);
    if (followUp) {
      followUp.status = status;
      if (sentAt) {
        followUp.sentAt = sentAt;
      }
      this.followUps.set(id, followUp);
    }
  }

  // Attachments
  async createAttachment(insertAttachment: InsertAttachment): Promise<Attachment> {
    const id = randomUUID();
    const attachment: Attachment = {
      id,
      emailId: insertAttachment.emailId ?? null,
      followUpId: insertAttachment.followUpId ?? null,
      fileName: insertAttachment.fileName,
      fileSize: insertAttachment.fileSize,
      fileType: insertAttachment.fileType,
      fileUrl: insertAttachment.fileUrl,
      createdAt: new Date()
    };
    this.attachments.set(id, attachment);
    return attachment;
  }

  async getAttachmentsByEmail(emailId: string): Promise<Attachment[]> {
    return Array.from(this.attachments.values()).filter(a => a.emailId === emailId);
  }

  // Outcomes
  async createOutcome(insertOutcome: InsertOutcome): Promise<Outcome> {
    const id = randomUUID();
    const outcome: Outcome = {
      id,
      prospectId: insertOutcome.prospectId,
      campaignId: insertOutcome.campaignId,
      outcomeType: insertOutcome.outcomeType,
      scheduledFor: insertOutcome.scheduledFor ?? null,
      notes: insertOutcome.notes ?? null,
      createdAt: new Date()
    };
    this.outcomes.set(id, outcome);
    return outcome;
  }

  async getOutcomesByProspect(prospectId: string): Promise<Outcome[]> {
    return Array.from(this.outcomes.values()).filter(o => o.prospectId === prospectId);
  }

  async getOutcomesByCampaign(campaignId: string): Promise<Outcome[]> {
    return Array.from(this.outcomes.values()).filter(o => o.campaignId === campaignId);
  }
}

export const storage = new MemStorage();
