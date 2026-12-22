export const categories = [
  "Web Development",
  "UI/UX",
  "AI & Automation",
  "Software",
  "Cloud",
] as const;
export interface Lesson {
  id: string;
  title: string;
  content: string;
  points: string[];
  practiceExercise: string;
}
export interface Course {
  id: string;
  title: string;
  category: (typeof categories)[number];
  level: "Beginner" | "Intermediate";
  illustration: string;
  description: string;
  learningOutcomes: string[];
  lessons: Lesson[];
}
function lesson(
  id: string,
  title: string,
  content: string,
  points: string[],
  practiceExercise: string,
): Lesson {
  return { id, title, content, points, practiceExercise };
}

export const courses: Course[] = [
  {
    id: "web",
    title: "Modern Web Development",
    category: "Web Development",
    level: "Beginner",
    illustration: "web-development",
    description:
      "Build a responsive portfolio with HTML, CSS and interactive JavaScript.",
    learningOutcomes: [
      "Structure a page with semantic HTML",
      "Adapt a layout to different screens",
      "Handle an interaction in JavaScript",
    ],
    lessons: [
      lesson(
        "html",
        "Structure a page with HTML",
        "A portfolio needs a clear reading order even before styling. HTML landmarks tell visitors where navigation ends and the main work begins.",
        [
          "Give the page one descriptive h1 and each project an h2.",
          "Use links for destinations and buttons for actions.",
        ],
        "Write the HTML for a portfolio with a navigation link to a projects section. Turn off styles and check the order.",
      ),
      lesson(
        "css",
        "Style a project card",
        "The CSS box model separates the space inside a card from space between cards. With border-box, declared width includes padding and borders.",
        [
          "Padding gives the text room inside its border.",
          "A parent grid can control the gap between siblings.",
        ],
        "Style two project cards with 16px padding and a 24px grid gap. Check their widths in browser developer tools.",
      ),
      lesson(
        "responsive",
        "Design for changing widths",
        "Responsive design starts with content that fits a narrow screen. A grid can add columns when there is enough room for readable cards.",
        [
          "Use max-width: 100% on images.",
          "Choose a breakpoint where the content has room to sit side by side.",
        ],
        "Start with a single column. Add a two-column layout above 48rem and test at 320px and 900px.",
      ),
      lesson(
        "javascript",
        "Add a JavaScript interaction",
        "An event listener runs a function when someone interacts with a control. A project summary can reveal details without navigating away.",
        [
          "Listen for click on a native button.",
          "Keep aria-expanded in sync with the hidden state of the details.",
        ],
        "Build a Show details button. Activate it twice with Enter and check that the details return to their original state.",
      ),
    ],
  },
  {
    id: "design",
    title: "UI/UX Design Fundamentals",
    category: "UI/UX",
    level: "Beginner",
    illustration: "ui-ux-design",
    description:
      "Map user flows and design accessible interfaces with clear visual hierarchy.",
    learningOutcomes: [
      "Prioritize information using design principles",
      "Sketch a task from entry to confirmation",
      "Check a prototype with a keyboard",
    ],
    lessons: [
      lesson(
        "hierarchy",
        "Choose a visual hierarchy",
        "Visual hierarchy guides the eye toward the main task. On a booking page, the selected date and primary action need to stand out from secondary details.",
        [
          "Group related information by spacing.",
          "Reserve the strongest emphasis for the next action.",
        ],
        "Sketch a booking card. Show it for five seconds to a friend and ask which action they noticed first.",
      ),
      lesson(
        "flows",
        "Map user flows",
        "A user flow traces the decisions someone makes to finish a task. Mapping an unavailable date early helps you plan recovery.",
        [
          "Start with a specific goal and end state.",
          "Include a path back after an error.",
        ],
        "Draw a date selection flow with one available date and one sold-out date. Keep the previous choices when returning.",
      ),
      lesson(
        "interface",
        "Design interface states",
        "A control communicates what can happen next. Consistent labels and visible feedback help people tell whether their request went through.",
        [
          "Describe the action in the button label.",
          "Plan idle, pending, success and error states.",
        ],
        "Draw four versions of a booking button and write one useful recovery instruction for a failed booking.",
      ),
      lesson(
        "accessibility",
        "Review accessibility",
        "Some visitors navigate entirely by keyboard. The order and visibility of focus should make sense even when the screen is zoomed.",
        [
          "Pair error colours with explanatory text.",
          "Check that each input has a persistent label.",
        ],
        "Walk through a booking form with Tab, Shift+Tab and Enter. Record one improvement to focus order or visibility.",
      ),
    ],
  },
  {
    id: "ai",
    title: "AI & Automation Essentials",
    category: "AI & Automation",
    level: "Beginner",
    illustration: "ai-automation",
    description:
      "Plan useful automation workflows and evaluate AI output responsibly.",
    learningOutcomes: [
      "Distinguish prediction from a fixed rule",
      "Design a reviewable workflow",
      "Evaluate outputs against labelled examples",
    ],
    lessons: [
      lesson(
        "model",
        "AI fundamentals",
        "A classifier estimates which label best fits an input. A simple rule can handle an exact phrase, while a model may recognize other ways to express the same intent.",
        [
          "Define possible labels before collecting examples.",
          "Keep ambiguous requests available for human review.",
        ],
        "Invent six support requests and sort them into billing, technical and other. Identify one that fits two labels.",
      ),
      lesson(
        "workflow",
        "Build an automation workflow",
        "An automation starts with a trigger, evaluates conditions and performs an action. A support queue can suggest a category before a person confirms it.",
        [
          "Choose one event that starts the workflow.",
          "Record whether a request has already been handled.",
        ],
        "Diagram an incoming ticket, a suggested category and a reviewer decision. Add a branch for a duplicate ticket.",
      ),
      lesson(
        "evaluation",
        "Measure useful results",
        "Compare suggested labels with a separate set of examples labelled by people. An overall score can hide a recurring mistake for one category.",
        [
          "Count correct suggestions for each label.",
          "Inspect examples where the model and reviewer disagree.",
        ],
        "Create a table of ten expected and predicted labels. Calculate the proportion correct and describe the most common mistake.",
      ),
      lesson(
        "review",
        "Use AI responsibly",
        "A generated reply can sound convincing even when it includes unsupported details. A reviewer needs a way to verify claims before sending a reply.",
        [
          "Use fictional examples for experiments.",
          "Require approval for actions that affect a customer.",
        ],
        "Draft a checklist for reviewing a suggested refund reply. Include a source check and a path for uncertain cases.",
      ),
    ],
  },
  {
    id: "react",
    title: "React & TypeScript",
    category: "Web Development",
    level: "Intermediate",
    illustration: "software-development",
    description:
      "Create reusable components with typed props, state and predictable updates.",
    learningOutcomes: [
      "Define a reusable interface",
      "Pass typed data between components",
      "Derive a filtered list from state",
    ],
    lessons: [
      lesson(
        "components",
        "Find component boundaries",
        "A component groups markup and behaviour around a single purpose. A reading list can render a BookCard for each item while the list controls ordering.",
        [
          "Give each component a clear input and responsibility.",
          "Use a stable book ID as the list key.",
        ],
        "Split a reading list into a page, a filter and a book card. Write down the data each needs.",
      ),
      lesson(
        "props",
        "Type component props",
        "A TypeScript interface documents the values a parent must provide. A union such as 'reading' | 'finished' restricts status to known choices.",
        [
          "Declare optional properties only when absence is meaningful.",
          "Use a callback prop to report a user action.",
        ],
        "Define BookCardProps with a title, status and onFinish callback. Try passing an unsupported status and read the compiler message.",
      ),
      lesson(
        "state",
        "Update state safely",
        "React renders a snapshot of state. When an update depends on the previous list, a functional setter lets you work from the latest value.",
        [
          "Create a new array with map or filter.",
          "Keep shared state in the closest common parent.",
        ],
        "Implement a button that marks one book finished using its ID. Check that other cards keep their original status.",
      ),
      lesson(
        "derived",
        "Derive the visible list",
        "Storing both a list and a filtered copy creates two values that can drift apart. Compute the visible items from the current filter during rendering.",
        [
          "Keep the query and original collection as inputs.",
          "Calculate the result count from the visible array.",
        ],
        "Add a case-insensitive title search. Finish a book while filtering and verify its new status after clearing the query.",
      ),
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    category: "Software",
    level: "Intermediate",
    illustration: "software-development",
    description:
      "Design REST APIs, model database records and validate incoming requests.",
    learningOutcomes: [
      "Read an HTTP exchange",
      "Design a small resource API",
      "Model and validate related records",
    ],
    lessons: [
      lesson(
        "http",
        "Read an HTTP exchange",
        "An HTTP request specifies a method and destination. The response combines a status code, headers and an optional body describing the result.",
        [
          "GET reads a representation of a resource.",
          "Content-Type describes the body format.",
        ],
        "Write an example GET request for /books/7. Sketch a JSON response and a second response for an unknown ID.",
      ),
      lesson(
        "rest",
        "Plan a REST API",
        "A resource URL identifies an object or collection. A client can create an item by posting to the collection and receive the new resource location.",
        [
          "Use consistent plural names for collections.",
          "A successful creation can return 201 and a Location header.",
        ],
        "Specify methods, paths and response codes for listing, creating and updating books.",
      ),
      lesson(
        "database",
        "Model database relationships",
        "A primary key identifies a row. A foreign key connects records so an author name can be maintained in one place.",
        [
          "Choose a stable identifier for each table.",
          "A join combines related rows for a query.",
        ],
        "Design authors and books tables for a single-author library. Sketch a join that displays each book with its author.",
      ),
      lesson(
        "validation",
        "Validate request data",
        "A server needs to check incoming values independently of a form. Validation should happen before any changes are saved.",
        [
          "Check required fields, types and allowed ranges.",
          "Return clear field-level messages for invalid data.",
        ],
        "Write validation rules for a title and page count. Test an empty title, zero pages, a decimal and a valid book.",
      ),
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Digital Solutions",
    category: "Cloud",
    level: "Intermediate",
    illustration: "digital-solutions",
    description:
      "Plan hosting, deployment and monitoring for a cloud-based web project.",
    learningOutcomes: [
      "Choose hosting for a workload",
      "Trace a request through infrastructure",
      "Plan a release and rollback",
    ],
    lessons: [
      lesson(
        "basics",
        "Cloud fundamentals",
        "Cloud platforms provide computing, storage and networking on demand. A static portfolio can be served as files, while a live inventory lookup needs a running service.",
        [
          "Separate static assets from dynamic responses.",
          "Estimate usage before choosing capacity.",
        ],
        "List the components of a small shop and label each as static content, computation or stored data.",
      ),
      lesson(
        "hosting",
        "Trace a hosting request",
        "DNS helps a browser locate the host for a domain. A content delivery network can serve a cached asset close to the visitor.",
        [
          "The origin holds the authoritative copy of an asset.",
          "Versioned filenames let a browser distinguish new builds.",
        ],
        "Draw the path from a browser to a cached image and then show what happens on a cache miss.",
      ),
      lesson(
        "deploy",
        "Prepare a deployment",
        "A build creates the files that will run in production. Promoting the same tested build reduces surprises between preview and release.",
        [
          "Check asset paths and direct links in a preview.",
          "Keep the previous build available for recovery.",
        ],
        "Write a release checklist for a portfolio hosted under a project subdirectory. Include a direct page refresh.",
      ),
      lesson(
        "monitor",
        "Monitor digital infrastructure",
        "A healthy home page can hide broken resources elsewhere. Monitoring representative user journeys gives a better picture of the release.",
        [
          "Track response times and failed requests.",
          "Compare measurements before and after each change.",
        ],
        "Imagine a deployment where half the image requests fail. Choose a rollback trigger and describe how to confirm recovery.",
      ),
    ],
  },
];
