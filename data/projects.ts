export type Project = {
  slug: string;
  title: string;
  client: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  category: string;
  featured: boolean;
  year: string;
  results: string[];
};

/** Placeholder projects matching Provelopers homepage layout — replace when you share real ones */
export const projects: Project[] = [
  {
    slug: "we-bring-everything-to-your-door",
    title: "We bring everything to your door",
    client: "Envato",
    summary:
      "We've created a unique visual system and strategy across the wide existing spectrum of visible mobile applications.",
    description:
      "Placeholders matching the Provelopers homepage portfolio cards. Replace with Ethical Technology case studies when ready.",
    image: "/pro/project-1.webp",
    imageAlt: "E-commerce delivery project",
    tags: ["Brand", "UX Strategy", "UI/UX Design"],
    category: "E-commerce",
    featured: true,
    year: "2019",
    results: ["Strategy", "UI/UX Design", "Art Direction"],
  },
  {
    slug: "awesome-app-for-your-modern-lifestyle",
    title: "Awesome App for your modern lifestyle",
    client: "Envato",
    summary:
      "We've created a unique visual system and strategy across the wide existing spectrum of visible mobile applications.",
    description:
      "Placeholder project card. Share your real projects and we will swap this content.",
    image: "/pro/project-2.webp",
    imageAlt: "Lifestyle mobile app",
    tags: ["Brand Strategy", "UX Strategy", "UI/UX Design"],
    category: "E-commerce",
    featured: true,
    year: "2019",
    results: ["Strategy", "UI/UX Design", "Art Direction"],
  },
  {
    slug: "affordable-eye-fashion",
    title: "Affordable Eye-Fashion",
    client: "Envato",
    summary:
      "We've created a unique visual system and strategy across the wide existing spectrum of visible mobile applications.",
    description:
      "Placeholder project card. Share your real projects and we will swap this content.",
    image: "/pro/project-3.webp",
    imageAlt: "Eye fashion e-commerce",
    tags: ["Brand Strategy", "UX Strategy", "UI/UX Design"],
    category: "E-commerce",
    featured: true,
    year: "2019",
    results: ["Strategy", "UI/UX Design", "Art Direction"],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
