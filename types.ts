import React from 'react';

export interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  points: string[];
}

export interface Project {
  title: string;
  tech: string[];
  description: string[];
  link?: string;
}

export enum SkillCategory {
  LANGUAGES = 'Languages',
  BACKEND = 'Backend & DB',
  DEVOPS = 'DevOps & Cloud',
  FRAMEWORKS = 'Libraries & Frameworks'
}

export interface Skill {
  name: string;
  category: SkillCategory;
  icon?: React.ReactNode;
  level: number; // 0 to 100
  featured?: boolean;
}