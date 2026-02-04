
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export interface Skill {
  name: string;
  category: string;
}

export interface NavItem {
  label: string;
  href: string;
}
