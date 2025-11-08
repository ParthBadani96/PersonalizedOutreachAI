import OpenAI from 'openai';
import pRetry from 'p-retry';

// This is using Replit's AI Integrations service
const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY
});

interface EmailGenerationInput {
  prospectName: string;
  prospectTitle: string;
  companyName: string;
  researchData: any;
  resumeData: any;
  jobTitle: string;
  jobDescription?: string;
}

export async function generatePersonalizedEmail(input: EmailGenerationInput): Promise<{ subject: string; body: string }> {
  const prompt = `You are an expert cold email writer who crafts highly personalized, human, research-driven emails that get responses.

CRITICAL REQUIREMENTS:
1. Subject line MUST be whacky, creative, and professional - make it attention-grabbing by referencing something specific from their life/company
2. Email body MUST sound 100% HUMAN - no generic AI language, no fluff, no corporate speak
3. Use specific research insights to show you've done your homework
4. Be funny/witty where appropriate but stay professional
5. Show concrete value and fit for the role
6. Keep it concise - around 150-200 words max
7. NO generic phrases like "I hope this email finds you well" or "I wanted to reach out"

PROSPECT INFO:
- Name: ${input.prospectName}
- Title: ${input.prospectTitle}
- Company: ${input.companyName}

RESEARCH INSIGHTS:
${JSON.stringify(input.researchData, null, 2)}

MY BACKGROUND (from resume):
${JSON.stringify(input.resumeData, null, 2)}

TARGET ROLE:
- Job Title: ${input.jobTitle}
- Description: ${input.jobDescription || 'Not provided'}

EXAMPLE SUBJECT LINE (this style/creativity):
"I pay my contractors so much, Travis Kalanick just DMed me 'bro, chill'"

EXAMPLE TONE (casual, research-heavy, shows value):
"Being a 22-year-old dropout building the fastest-growing company ever is one thing, but paying contractors $1.5M daily when Uber paid $1M total and Airbnb paid $10M total at your stage is another level entirely."

Generate a subject line and email body that:
1. Opens with a specific insight about them or their company that's impressive/interesting
2. Connects why you're reaching out (role fit)
3. Shows concrete value you've delivered in similar situations
4. Ends with a low-pressure ask for time

Return JSON format:
{
  "subject": "creative subject line here",
  "body": "email body here"
}`;

  return await pRetry(
    async () => {
      const response = await openai.chat.completions.create({
        model: 'gpt-5', // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' },
        max_completion_tokens: 8192,
      });

      const content = response.choices[0]?.message?.content || '{}';
      return JSON.parse(content);
    },
    {
      retries: 3,
      minTimeout: 2000,
      maxTimeout: 10000,
    }
  );
}

export async function generateFollowUpEmail(
  originalEmail: { subject: string; body: string },
  prospectName: string,
  daysSinceOriginal: number
): Promise<{ subject: string; body: string }> {
  const prompt = `You are writing a follow-up email. The original email was sent ${daysSinceOriginal} days ago.

ORIGINAL EMAIL:
Subject: ${originalEmail.subject}
Body: ${originalEmail.body}

Create a SHORT (75-100 words max) follow-up email that:
1. Acknowledges they might be busy
2. Adds new value or a different angle
3. References the 30-60-90 day plan attachment
4. Makes it easy to respond
5. Stays funny/human but professional

Return JSON:
{
  "subject": "Re: ${originalEmail.subject}",
  "body": "follow up body here"
}`;

  return await pRetry(
    async () => {
      const response = await openai.chat.completions.create({
        model: 'gpt-5', // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' },
        max_completion_tokens: 4096,
      });

      const content = response.choices[0]?.message?.content || '{}';
      return JSON.parse(content);
    },
    {
      retries: 3,
      minTimeout: 2000,
      maxTimeout: 10000,
    }
  );
}

export async function generate306090Plan(
  jobTitle: string,
  companyName: string,
  resumeData: any
): Promise<string> {
  const prompt = `Create a detailed 30-60-90 day plan for a ${jobTitle} role at ${companyName}.

MY BACKGROUND:
${JSON.stringify(resumeData, null, 2)}

Create a strategic plan with:
- 0-30 Days: Onboarding, learning, quick wins
- 30-60 Days: Implementation, relationship building, early metrics
- 60-90 Days: Strategic initiatives, optimization, scalable frameworks

For EACH period, provide 3-4 specific, actionable initiatives that show:
1. Understanding of the role
2. How my background applies
3. Measurable outcomes

Format as markdown with clear sections.`;

  return await pRetry(
    async () => {
      const response = await openai.chat.completions.create({
        model: 'gpt-5', // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
        messages: [{ role: 'user', content: prompt }],
        max_completion_tokens: 8192,
      });

      return response.choices[0]?.message?.content || '';
    },
    {
      retries: 3,
      minTimeout: 2000,
      maxTimeout: 10000,
    }
  );
}
