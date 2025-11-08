import * as pdfParse from 'pdf-parse';

export interface ExtractedResumeData {
  rawText: string;
  experience: string[];
  skills: string[];
  achievements: string[];
  projects: string[];
}

export async function parseResume(buffer: Buffer): Promise<ExtractedResumeData> {
  const data = await (pdfParse as any).default(buffer);
  const text = data.text;

  // Simple extraction - in production this would use more sophisticated NLP
  const lines = text.split('\n').filter(line => line.trim().length > 0);
  
  const experience: string[] = [];
  const skills: string[] = [];
  const achievements: string[] = [];
  const projects: string[] = [];

  let section = '';
  
  for (const line of lines as string[]) {
    const lower = line.toLowerCase();
    
    // Detect sections
    if (lower.includes('experience') || lower.includes('work history')) {
      section = 'experience';
      continue;
    } else if (lower.includes('skill') || lower.includes('technical')) {
      section = 'skills';
      continue;
    } else if (lower.includes('achievement') || lower.includes('accomplishment')) {
      section = 'achievements';
      continue;
    } else if (lower.includes('project')) {
      section = 'projects';
      continue;
    }

    // Add to appropriate section
    if (section === 'experience' && line.trim().length > 20) {
      experience.push(line.trim());
    } else if (section === 'skills') {
      skills.push(line.trim());
    } else if (section === 'achievements') {
      achievements.push(line.trim());
    } else if (section === 'projects') {
      projects.push(line.trim());
    }
  }

  return {
    rawText: text,
    experience: experience.slice(0, 10), // Top 10 items
    skills: skills.slice(0, 20),
    achievements: achievements.slice(0, 10),
    projects: projects.slice(0, 5),
  };
}
