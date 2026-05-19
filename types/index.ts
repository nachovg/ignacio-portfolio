export type TechCategory = {
    title: string;
    items: string[];
};

export type experienceItem = {
    title: string; 
    company?: string;
    period: string; 
    description: string; 
    highlights: string[]; 
    technologies: string[];
};

export type Project = {
    title: string;
    description: string;
    technologies: string[];
    status: "In Progress" | "Completed" | "Planned";
    link?: string;
    github?: string;
};

export type Article = {
    title: string;
    description: string;
    slug: string;
    status: "Draft" | "Published";
};