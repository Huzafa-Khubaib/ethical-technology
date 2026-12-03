export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

export const team: TeamMember[] = [
  {
    name: "Amina Rahman",
    role: "Founder & Product Lead",
    bio: "Sets honest scopes and keeps every engagement aligned with client outcomes.",
    image: "/team/amina.svg",
  },
  {
    name: "Jonas Keller",
    role: "Engineering Lead",
    bio: "Owns architecture quality — clean APIs, tested code, and privacy by default.",
    image: "/team/jonas.svg",
  },
  {
    name: "Sofia Mendes",
    role: "Design Lead",
    bio: "Crafts calm, trustworthy interfaces that make complex products feel simple.",
    image: "/team/sofia.svg",
  },
  {
    name: "Dev Patel",
    role: "Mobile Lead",
    bio: "Ships React Native apps for Android and iOS with store-ready polish.",
    image: "/team/dev.svg",
  },
];
