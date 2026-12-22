export const services = [
  {
    id: "web-development",
    name: "Web Development",
    summary:
      "Build fast, responsive and scalable web applications tailored to your business.",
    description:
      "Build modern, responsive websites and web applications tailored to business requirements.",
    title: "Build fast, responsive web experiences.",
    capabilities: [
      "Responsive websites",
      "Modern web applications",
      "Component-based frontend development",
      "Performance and accessibility",
    ],
  },
  {
    id: "ai-automation",
    name: "AI & Automation",
    summary:
      "Leverage AI to automate workflows, boost efficiency and unlock new growth opportunities.",
    description:
      "Explore intelligent automation, AI-assisted workflows and practical productivity solutions.",
    title: "Make everyday workflows more intelligent.",
    capabilities: [
      "AI-assisted workflows",
      "Business process automation",
      "Intelligent integrations",
      "Productivity-focused solutions",
    ],
  },
  {
    id: "ui-ux-design",
    name: "UI/UX Design",
    summary:
      "Create intuitive, user-centric designs that deliver exceptional digital experiences.",
    description:
      "Create intuitive, accessible digital experiences through thoughtful user-centered design.",
    title: "Design experiences that feel effortless.",
    capabilities: [
      "User journeys and information architecture",
      "Wireframes and interactive prototypes",
      "Responsive interface design",
      "Accessible design systems",
    ],
  },
  {
    id: "software-development",
    name: "Software Development",
    summary:
      "Design and develop reliable, maintainable and future-ready software solutions.",
    description:
      "Develop maintainable and scalable software solutions designed around business needs.",
    title: "Build reliable software that grows with you.",
    capabilities: [
      "Business applications",
      "Modular software architecture",
      "API integration",
      "Maintainable development practices",
    ],
  },
  {
    id: "digital-solutions",
    name: "Digital Solutions",
    summary:
      "Build custom digital products that solve real business challenges and deliver meaningful results.",
    description:
      "Connect technology, design and digital workflows to solve practical business challenges.",
    title: "Connect technology with business goals.",
    capabilities: [
      "Digital workflow improvements",
      "Cloud-ready solution planning",
      "Platform integration",
      "Digital product development",
    ],
  },
] as const;
export type Service = (typeof services)[number];
