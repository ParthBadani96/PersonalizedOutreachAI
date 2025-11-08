# OutreachIQ - AI-Powered Cold Email Outreach Platform

## Overview
OutreachIQ is a comprehensive AI-powered cold email outreach platform designed for job seekers and contractors. The platform generates highly personalized, human-sounding, research-driven emails to hiring managers and decision-makers.

## Key Features

### Core Functionality
- **Resume Management**: Upload resume once, reuse across all campaigns (persistent storage)
- **Multi-Recipient Campaigns**: Target multiple decision-makers at same company with personalized variations
- **AI Email Generation**: GPT-5-powered emails that are human, funny, and research-driven (NOT generic AI tone)
- **Deep Research**: Automated prospect research via LinkedIn, GitHub, company pages, and news
- **Gmail Integration**: Direct email sending with CAN-SPAM compliance
- **Follow-Up Automation**: Automatic follow-ups every 2 days with shorter, precise emails
- **30-60-90 Day Plans**: AI-generated strategic plans customized to role and company
- **Comprehensive Tracking**: CRM-like dashboard tracking campaigns, prospects, emails, and outcomes

### Campaign Workflow
1. **Select Resume**: Choose from uploaded resumes
2. **Company & Role Details**: Enter job title, description, company info
3. **Find Prospects**: Automatically discover decision-makers
4. **Research**: Deep research on each prospect (LinkedIn, GitHub, news, social)
5. **Generate Emails**: AI creates personalized emails with whacky subject lines
6. **Review & Send**: Review all emails before sending

## Technical Architecture

### Backend (Node.js/Express)
- **Database Schema**: 8 tables (resumes, companies, campaigns, prospects, emails, followUps, attachments, outcomes)
- **Storage**: In-memory storage (MemStorage) - recommended to migrate to PostgreSQL for production
- **Services**:
  - `resumeParser.ts`: PDF parsing and data extraction
  - `webScraper.ts`: Prospect research (GitHub API integration, news search)
  - `emailGenerator.ts`: GPT-5-powered email generation with human tone
  - `gmailService.ts`: Gmail integration with CAN-SPAM compliance

### Frontend (React/Vite)
- **Framework**: React with Wouter routing, TanStack Query
- **UI**: Shadcn components with custom OutreachIQ branding
- **Pages**: Dashboard, Campaigns, Campaign Detail, New Campaign (6-step wizard), Resumes, Analytics
- **Design**: Modern SaaS aesthetic with blue/purple color scheme

### API Routes
- `/api/resumes` - Resume upload/management
- `/api/companies` - Company creation
- `/api/campaigns` - Campaign CRUD operations
- `/api/campaigns/:id/find-prospects` - Discover decision-makers
- `/api/prospects/:id/research` - Research prospect
- `/api/prospects/:id/generate-email` - Generate personalized email
- `/api/emails` - Send emails with follow-up scheduling
- `/api/outcomes` - Track interviews, calls, coffee chats

## Email Generation Philosophy
The platform focuses on creating emails that:
1. **Sound human**: NO generic AI language, no corporate speak
2. **Are research-driven**: Use specific insights from prospect research
3. **Are funny/creative**: Whacky subject lines and witty content
4. **Show value**: Demonstrate concrete fit and worth
5. **Are concise**: 150-200 words max

### Example Subject Line Style
"I pay my contractors so much, Travis Kalanick just DMed me 'bro, chill'"

## Current Limitations & Production Recommendations

### Gmail Integration
- Currently simulated - requires OAuth setup for production
- Use Google Mail connector with proper authentication
- Implement email tracking (opens, clicks, replies)

### Web Scraping
- GitHub API: ✅ Implemented with real API calls
- LinkedIn: Requires paid API (Sales Navigator) or scraping service
- News: Recommend NewsAPI.org or similar service
- Social Media: Requires platform-specific API access

### Storage
- Currently using in-memory storage (data lost on restart)
- **Recommended**: Migrate to PostgreSQL using Drizzle ORM
- Database tables already defined in `shared/schema.ts`

## Recent Changes
- November 8, 2025: Initial implementation with 6-step campaign workflow
- Implemented resume upload with PDF parsing
- Created comprehensive UI with sidebar navigation
- Built AI email generation with GPT-5 model
- Added GitHub API integration for real prospect research

## User Preferences
- Wants modern, exciting branding (OutreachIQ)
- Prefers information-dense dashboards
- Values research quality over speed
- Expects production-ready features, not prototypes

## Environment Variables
- `AI_INTEGRATIONS_OPENAI_BASE_URL`: OpenAI API endpoint (via Replit AI Integrations)
- `AI_INTEGRATIONS_OPENAI_API_KEY`: OpenAI API key (via Replit AI Integrations)
- Future: Gmail OAuth credentials when implementing real sending

## Next Steps for Production
1. Migrate from MemStorage to PostgreSQL database
2. Implement real Gmail OAuth and sending
3. Add premium research APIs (LinkedIn, NewsAPI, etc.)
4. Build email tracking system (opens, clicks, replies)
5. Implement advanced filtering and analytics
6. Add 30-60-90 day plan PDF export
7. Create attachment management for portfolios/projects
