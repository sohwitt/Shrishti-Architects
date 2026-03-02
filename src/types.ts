export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface Project {
  id: number | string;
  image: string;
  category: string;
  title: string;
  description?: string;
  location?: string;
  status?: string;
  tags?: string[];
  slug?: string;
  gallery?: string[];
}

export interface ComparisonData {
  id: number;
  beforeImage: string;
  afterImage: string;
  label: string;
}

export interface Client {
  name: string;
  quote: string;
  projectName: string;
  role: string;
  projectSlug?: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface ProjectCategory {
  title: string;
  projects: Project[];
}