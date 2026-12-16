export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  icon: string;
  shortDescription: string;
  description: string;
  features: string[];
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  features: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  image?: string;
}
