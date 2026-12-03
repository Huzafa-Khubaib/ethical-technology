export const servicesOverview = [
  {
    id: "frontend",
    title: "Web Design & Development",
    description: "Hire web designers and developers to scale your business.",
    href: "/services#frontend",
    icon: "MonitorSmartphone",
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    description: "Hire mobile app developers to scale your business.",
    href: "/services#mobile",
    icon: "Smartphone",
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description: "Custom systems, APIs and databases built to scale.",
    href: "/services#backend",
    icon: "Server",
  },
  {
    id: "design",
    title: "UI/UX Design",
    description: "Research-backed flows and polished product interfaces.",
    href: "/services#design",
    icon: "Palette",
  },
] as const;

export const servicesDetailed = [
  {
    id: "frontend",
    title: "Web Design & Development",
    subtitle: "Interfaces that convert",
    description:
      "We craft responsive web apps and marketing sites with modern React/Next.js stacks. Every build prioritizes performance, accessibility, and clear UX.",
    highlights: [
      "Next.js App Router & React",
      "Design systems and component libraries",
      "Core Web Vitals and SEO",
      "Dashboards, SaaS UIs, marketing sites",
    ],
    deliverables: [
      "Production-ready UI",
      "Responsive layouts",
      "Analytics instrumentation",
    ],
    color: "pink",
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    subtitle: "iOS, Android & hybrid",
    description:
      "Our mobile team designs and builds beautiful iOS, Android, and hybrid applications — with React Native and store-ready quality from day one.",
    highlights: [
      "iOS & Android apps",
      "React Native cross-platform",
      "Push notifications & offline patterns",
      "App Store & Play Store support",
    ],
    deliverables: [
      "Store-ready builds",
      "CI for mobile pipelines",
      "Post-launch hotfix support",
    ],
    color: "yellow",
  },
  {
    id: "backend",
    title: "Backend & APIs",
    subtitle: "Systems without shortcuts",
    description:
      "From REST/GraphQL APIs to custom business systems — secure schemas, auth, and integrations with transparent architecture docs.",
    highlights: [
      "Node.js & Python backends",
      "PostgreSQL & MongoDB",
      "Auth, roles & billing integrations",
      "Privacy-minded data handling",
    ],
    deliverables: [
      "Documented API contracts",
      "Database design & migrations",
      "Deployment-ready services",
    ],
    color: "blue",
  },
  {
    id: "design",
    title: "UI/UX Design",
    subtitle: "Clarity over decoration",
    description:
      "Wireframes, prototypes, and polished UI tied to real user goals — so complex products feel simple and trustworthy.",
    highlights: [
      "User flows & prototypes",
      "Design systems",
      "Usability reviews",
      "Handoff-ready specs",
    ],
    deliverables: [
      "Figma source files",
      "Component libraries",
      "Usability recommendations",
    ],
    color: "green",
  },
  {
    id: "devops",
    title: "DevOps & Maintenance",
    subtitle: "Ongoing care with honest SLAs",
    description:
      "Monitoring, updates, performance tuning, and security patches — with clear retainers and no surprise fees.",
    highlights: [
      "CI/CD, Docker, AWS, Firebase",
      "Uptime monitoring",
      "Security patches",
      "Cost optimization",
    ],
    deliverables: [
      "Runbooks & dashboards",
      "Monthly health reports",
      "Prioritized backlog support",
    ],
    color: "purple",
  },
] as const;

/** Mobile-page style service cards (Provelopers layout) */
export const mobileStyleServices = [
  {
    id: "ios",
    title: "iOS App Development",
    description:
      "Ethical Technology delivers secure and reliable apps for Apple products. We use Swift and modern frameworks for the best user experience on iOS.",
    color: "pink" as const,
  },
  {
    id: "android",
    title: "Android App Development",
    description:
      "Full-spectrum Android apps for smartphones, tablets and more. Expertise in Kotlin and Java, with Python/Node APIs for custom backends.",
    color: "yellow" as const,
  },
  {
    id: "hybrid",
    title: "Hybrid App Development",
    description:
      "React Native developers build quality cross-platform apps and APIs that integrate with third-party services — one codebase, native feel.",
    color: "blue" as const,
  },
  {
    id: "windows",
    title: "Custom System Development",
    description:
      "One-stop custom software for web, desktop and internal systems. We build the right solution for your stack with honest scopes and timelines.",
    color: "green" as const,
  },
] as const;

export const collaborationModels = [
  {
    id: "project",
    title: "Project-Based",
    color: "purple" as const,
  },
  {
    id: "hourly",
    title: "Hire Developers on Hourly Basis",
    color: "orange" as const,
  },
  {
    id: "dedicated",
    title: "Dedicated Team of Developers",
    color: "blue" as const,
  },
  {
    id: "unsure",
    title: "I'm not sure",
    color: "green" as const,
  },
] as const;

export const engagementModels = [
  {
    title: "Dedicated Remote Team",
    description:
      "Looking for an offshore development team? Hire a dedicated remote team and get clear control over your resources — with ethical communication and transparent reporting.",
    cta: "Build your team",
    href: "/contact",
  },
  {
    title: "Project-Based Model",
    description:
      "Want to focus on business? Hand tech development to us. We define expected deliverables and timelines with a transparent fixed or staged budget.",
    cta: "Learn More",
    href: "/services",
  },
] as const;

export const whyChoose = [
  {
    title: "Transparent pricing",
    description:
      "Clear quotes, itemized scopes, and no buried fees. You always know what you’re paying for.",
    icon: "BadgeDollarSign",
  },
  {
    title: "On-time delivery",
    description:
      "Honest timelines with buffer for reality — we protect your launch date like it’s ours.",
    icon: "Clock",
  },
  {
    title: "Clean code",
    description:
      "Readable, tested, documented software your team can own long after we ship.",
    icon: "Code2",
  },
  {
    title: "Ongoing support",
    description:
      "Post-launch care with defined SLAs — fixes, features, and peace of mind.",
    icon: "Headset",
  },
] as const;

export const processSteps = [
  { step: "01", title: "Analysis", description: "Goals, constraints, and a transparent plan." },
  { step: "02", title: "Design", description: "Flows and interfaces your users understand." },
  { step: "03", title: "Development", description: "Iterative builds with demos you can click." },
  { step: "04", title: "Monitoring", description: "Quality checks and performance tracking." },
  { step: "05", title: "Launch", description: "Hardened release and go-live checklist." },
  { step: "06", title: "Evolution", description: "Support, improvements, and honest advice." },
] as const;

export const techStack = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "React Native", category: "Mobile" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "PostgreSQL", category: "Data" },
  { name: "MongoDB", category: "Data" },
  { name: "AWS", category: "Cloud" },
  { name: "Firebase", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "Angular", category: "Frontend" },
  { name: "Vue.js", category: "Frontend" },
  { name: "Laravel", category: "Backend" },
  { name: "Django", category: "Backend" },
] as const;

export const serviceOptions = [
  "Frontend development",
  "Backend & APIs",
  "Mobile apps (React Native)",
  "UI/UX design",
  "Maintenance & support",
  "Full product build",
  "Other / not sure",
] as const;

export const budgetRanges = [
  "Under $5k",
  "$5k – $15k",
  "$15k – $40k",
  "$40k – $100k",
  "$100k+",
  "Not sure yet",
] as const;
