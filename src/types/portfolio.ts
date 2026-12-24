export type ProjectCategory = 'Todos' | 'React' | 'Angular' | 'TypeScript' | 'Mobile';

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  tags: string[];
  repoUrl: string;
  demoUrl?: string;
  highlight: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  skills: { name: string; level: string }[];
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  type: 'experience' | 'education';
  summary: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}
