export type ProjectStatus = 'planned' | 'in-progress' | 'done';

export interface Material {
  id: string;
  name: string;
  cost: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  materials: Material[];
  imageUrl: string;
}