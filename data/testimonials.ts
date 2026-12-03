export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "Ethical Technology gave us a fixed quote that actually held. No change-order theater — just shipped software and clear communication.",
    name: "Maya Chen",
    role: "CEO",
    company: "Northline Retail",
  },
  {
    id: "2",
    quote:
      "They told us our first timeline was unrealistic — and then hit the revised date. That honesty built more trust than any sales deck.",
    name: "Luis Ortega",
    role: "CTO",
    company: "Pulse Wellness",
  },
  {
    id: "3",
    quote:
      "Clean code, documented APIs, and a handoff that didn’t leave us stranded. Exactly the partner SMBs need.",
    name: "Priya Nair",
    role: "Head of Product",
    company: "Ledgerly Fintech",
  },
  {
    id: "4",
    quote:
      "From design to React Native launch, every milestone was visible. Pricing and privacy practices matched their name.",
    name: "Tomás Berg",
    role: "Founder",
    company: "CargoTrack Logistics",
  },
];
