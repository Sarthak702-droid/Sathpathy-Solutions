export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  problemStatement: string;
  solution: string;
  iconName: string;
  deliveryTime: string;
  rating: string;
  quantifiedOutcome: string;
  techStack: string[];
  deliverables: string[];
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  duration: string;
  iconName: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  status: 'Shipped' | 'In Progress' | 'Case Study';
  summary: string;
  impact: string;
  clientType: string;
  techStack: string[];
  featured: boolean;
  image?: string;
  problem: string;
  solution: string;
  architecture: string[];
  keyResults: string[];
  demoUrl?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  author: string;
  authorRole: string;
  readTime: string;
  featured: boolean;
  content: string[];
  keyTakeaways: string[];
}

export interface ArticleWhitepaper {
  slug: string;
  type: 'Article' | 'Whitepaper';
  title: string;
  summary: string;
  category: string;
  date: string;
  author: string;
  downloadKey?: string;
  pages?: number;
  featured: boolean;
  abstract: string;
  sections: { title: string; body: string }[];
}

export interface ResourceItem {
  key: string;
  title: string;
  badge: string;
  description: string;
  filename: string;
  fileSize: string;
  format: string;
}

export interface BusinessDetails {
  companyName: string;
  tagline: string;
  positioning: string;
  established: string;
  founder: {
    name: string;
    role: string;
    email: string;
    phone: string;
    address: string;
    bio: string;
  };
  registration: {
    type: string;
    udyamNo: string;
    gstin: string;
    govContracting: boolean;
  };
}
