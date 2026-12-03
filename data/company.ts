/**
 * Central company content — edit here to update site copy.
 *
 * Tagline alternatives:
 * 1. "Software you can trust. Delivery you can count on."
 * 2. "Transparent tech partnerships from day one."
 */

export const company = {
  name: "Ethical Technology",
  shortName: "Ethical Tech",
  tagline: "Honest software. Built to scale.",
  description:
    "Ethical Technology is a technology consulting organization that connects strategy, design and engineering into a seamless workflow — with transparent pricing, honest timelines, and client data privacy.",
  email: "[EMAIL]",
  phone: "[NUMBER]",
  whatsapp: "[NUMBER]",
  location: "Serving startups & SMBs worldwide",
  mission: "Technology built on trust",
  heroTitle: "Technology Partner for Growing Businesses",
  heroSubtitle:
    "We design the best solutions and provide pain-free implementation to keep our valued customers loyal to our services.",
  story: {
    title: "Where People & Technology Meet",
    paragraphs: [
      "Ethical Technology connects strategy, design and engineering services into a seamless workflow devised to support clients every step of the way.",
      "We are passionate about creating valuable products and helping startups and SMBs climb the ladder of technological development — with transparent pricing and honest timelines.",
      "Our specialists have expertise across e-commerce, healthcare, education, finance, logistics, and more. Much of this success is owed to rigorous methodology that keeps delivery predictable.",
    ],
  },
  stats: [
    { label: "Successful Years", value: 8, suffix: "+" },
    { label: "Ideas brought to life", value: 120, suffix: "+" },
    { label: "Happy Clients", value: 85, suffix: "+" },
    { label: "Development Hours", value: 50, suffix: "k+" },
  ],
  values: [
    {
      title: "Transparency",
      description:
        "Pricing, scope, and risks are shared early — no hidden fees or vague milestones.",
    },
    {
      title: "Honesty",
      description:
        "We say no when a timeline is unrealistic, and we document trade-offs in plain language.",
    },
    {
      title: "Quality",
      description:
        "Clean, tested code and thoughtful UX — software that scales without accumulating debt.",
    },
    {
      title: "Privacy",
      description:
        "Client data, credentials, and IP are handled with production-grade care by default.",
    },
  ],
  offices: [
    {
      title: "USA – Head Office",
      lines: ["[USA ADDRESS LINE 1]", "[USA ADDRESS LINE 2]"],
    },
    {
      title: "CANADA",
      lines: ["[CA ADDRESS LINE 1]", "[CA ADDRESS LINE 2]"],
    },
    {
      title: "PAKISTAN",
      lines: ["[PK ADDRESS LINE 1]", "[PK ADDRESS LINE 2]"],
    },
  ],
  social: {
    facebook: "#",
    instagram: "#",
    twitter: "#",
    linkedin: "#",
  },
  nav: [
    { label: "Home", href: "/" },
    {
      label: "Services",
      href: "/services",
      children: [
        { label: "Web Design & Development", href: "/services#frontend" },
        { label: "Mobile App Development", href: "/services#mobile" },
        { label: "Backend & APIs", href: "/services#backend" },
        { label: "UI/UX Design", href: "/services#design" },
        { label: "DevOps & Maintenance", href: "/services#devops" },
      ],
    },
    { label: "Industries", href: "/services" },
    { label: "Dedicated Developers", href: "/contact" },
    {
      label: "Company",
      href: "/about",
      children: [
        { label: "About us", href: "/about" },
        { label: "Portfolio", href: "/portfolio" },
      ],
    },
  ],
} as const;

export type Company = typeof company;
