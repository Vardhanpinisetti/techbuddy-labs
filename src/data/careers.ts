export const departments = [
  "Engineering",
  "Design",
  "AI & Automation",
] as const;
export const roleTypes = ["Full-time", "Internship"] as const;
export interface Role {
  title: string;
  department: (typeof departments)[number];
  type: (typeof roleTypes)[number];
  overview: string;
  responsibilities: string[];
  skills: string[];
  learning: string[];
}
export const roles: Role[] = [
  {
    title: "Frontend Developer",
    department: "Engineering",
    type: "Full-time",
    overview:
      "Build responsive and accessible web experiences using modern frontend development practices.",
    responsibilities: [
      "Turn design layouts into reusable React components.",
      "Test keyboard navigation, focus order and responsive layouts.",
      "Measure page speed and optimize images and scripts.",
    ],
    skills: ["React", "TypeScript", "HTML", "CSS", "JavaScript"],
    learning: ["Browser testing", "Web performance", "Accessible forms"],
  },
  {
    title: "Full Stack Developer",
    department: "Engineering",
    type: "Full-time",
    overview:
      "Work across frontend interfaces, APIs and application logic to develop complete digital solutions.",
    responsibilities: [
      "Connect a React interface to a REST API.",
      "Design database records and validate incoming data.",
      "Write integration tests for success and error cases.",
    ],
    skills: ["React", "REST APIs", "Databases", "JavaScript or TypeScript"],
    learning: ["SQL queries", "API documentation", "Integration testing"],
  },
  {
    title: "UI/UX Designer",
    department: "Design",
    type: "Full-time",
    overview:
      "Design intuitive, accessible and user-centered digital product experiences.",
    responsibilities: [
      "Map user journeys and identify difficult steps.",
      "Prototype responsive flows and run usability reviews.",
      "Document component states and accessibility guidance for developers.",
    ],
    skills: ["Figma", "Wireframing", "Prototyping", "Design systems"],
    learning: ["User research", "Color contrast", "Interaction design"],
  },
  {
    title: "AI & Automation Intern",
    department: "AI & Automation",
    type: "Internship",
    overview:
      "Explore AI-assisted workflows, practical automation and intelligent integrations.",
    responsibilities: [
      "Identify repeatable tasks in a sample workflow.",
      "Connect a Python script to a test API using sample data.",
      "Compare automated results with expected outputs and flag errors for review.",
    ],
    skills: ["Python fundamentals", "APIs", "Automation", "Problem-solving"],
    learning: ["Prompt evaluation", "Responsible AI", "Workflow testing"],
  },
];
export const recruitmentFAQs = [
  [
    "Are these real job openings?",
    "No. The roles displayed here are demonstration content created for this practical assessment.",
  ],
  [
    "Can I submit a real application through this website?",
    "No. The application form demonstrates frontend functionality and does not submit applications.",
  ],
  [
    "Is my application information stored?",
    "No. The demo application does not persist or transmit personal information.",
  ],
  [
    "Can freshers explore the demo opportunities?",
    "Yes. The example roles demonstrate how opportunities for different experience levels could be presented.",
  ],
  [
    "How can I find genuine career opportunities?",
    "Refer to TechBuddy Labs' official recruitment channels for verified vacancies and application instructions.",
  ],
] as const;
