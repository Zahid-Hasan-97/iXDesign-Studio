export type Page = 'home' | 'projects' | 'projectDetail' | 'people' | 'personDetail' | 'service' | 'ideas' | 'researchDetail' | 'investigationDetail' | 'careers' | 'news' | 'newsDetail' | 'contact';

export interface ProjectItem {
    id: string;
    title: string;
    image: string;
    projectType?: string;
    service?: string;
    geography?: string;
    innovation?: string;
    location?: string;
    size?: string;
    description?: string[];
    gallery?: string[];
}

export interface PersonItem {
    id: string;
    name: string;
    title: string;
    roleCategory: string;
    discipline: string;
    image: string;
    email: string;
    bio: string[];
    relatedProjects: string[];
}

export interface InvestigationItem {
    id: string;
    title: string;
    date: string;
    image: string;
    content: string[];
}

export interface NewsItem {
    id: string;
    title: string;
    category: string;
    date: string;
    image: string;
    aspect: string;
    content: string[];
}