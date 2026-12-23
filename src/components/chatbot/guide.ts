import { information } from "../../data/information";
import { services } from "../../data/services";
import { courses } from "../../data/courses";
import { roles } from "../../data/careers";

export type Topic = "academy" | "careers" | "services";
export type Context = { topic?: Topic; project?: string[] };
export type Reply = {
  text: string;
  to?: string;
  label?: string;
  choices?: string[];
  summary?: string;
  context?: Context;
};
export interface GuideProvider {
  answer(input: string, context: Context): Reply | Promise<Reply>;
}

const start = "I want to start a project";
const options = {
  home: [
    "Help me explore your services",
    "I'm looking for a course",
    "I'm interested in career opportunities",
    start,
    "I have a question",
  ],
  academy: [
    "Which course should I start with?",
    "Show beginner-friendly courses",
    "How does learning progress work?",
  ],
  services: [
    "Help me choose a service",
    "I need a website",
    "I want to automate my business",
  ],
  careers: ["What roles are available?", "How can I apply?"],
};
export function suggestions(path: string) {
  const page = path.split("/")[1];
  return page === "academy" || page === "services" || page === "careers"
    ? options[page]
    : options.home;
}
export function sensitive(input: string) {
  return (
    /@|(?:\d[\s().+-]*){7}|\b(?:otp|cvv|ssn|my password|password is|passcode|secret|token|api[ _-]?key|credit card|my address|my name is)\b|[a-z0-9_-]{32,}/i.test(
      input,
    ) && !/^(?:i |how do i )?(forgot|reset) my password\??$/i.test(input)
  );
}
const types = [
  "Website",
  "Software platform",
  "Automation",
  "UI/UX design",
  "Digital solutions",
];
const terms = [
  /\b(web|websites?|sites?|ecommerce|store|shop|landing page|websites? development)\b/,
  /\b(ai|bots?|chatbots?|workflows?|automate\w*|automation)\b/,
  /\b(ui|ux|design\w*|prototype\w*|wireframes?)\b/,
  /\b(software|platforms?|apps?|saas|backend)\b/,
  /\b(digital|cloud|transformation|integration)\b/,
];
function link(text: string, to: string, label: string, topic?: Topic): Reply {
  return {
    text,
    to,
    label,
    context: { topic },
    choices: topic ? options[topic] : undefined,
  };
}
const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\d]+/gu, " ")
    .trim()
    .replace(/\b(servcies|servies|servics)\b/g, "services")
    .replace(/\b(acadamy|acedemy|acadmy)\b/g, "academy")
    .replace(/\b(carrers|careeers)\b/g, "careers")
    .replace(/\bwebiste\b/g, "website");
export const guide: GuideProvider = {
  answer(input, context) {
    const q = normalize(input);
    const resource =
      !context.project && information.find(([, , pattern]) => pattern.test(q));
    if (resource)
      return link(
        "Here’s the relevant guide for this assessment demo.",
        resource[1],
        resource[0],
      );
    if (q === "i have a question" && !context.project)
      return {
        text: "What would you like to know? Ask about TechBuddy Labs, our services, courses or demo roles.",
        choices: [
          "About TechBuddy Labs",
          "Contact",
          "Explore your services",
          "Help Center",
          "Privacy Policy",
        ],
      };
    if (q === "cancel" || q === "cancel project")
      return {
        text: "Project questions canceled. What else can I help you find?",
        context: {},
      };
    if (context.project) {
      const project = [...context.project, input];
      const cancel = ["Cancel project"];
      if (project.length === 1)
        return {
          text: "What should it do? Describe the main requirements without personal details.",
          context: { project },
          choices: cancel,
        };
      if (project.length === 2)
        return {
          text: "When would you like it ready?",
          choices: ["Flexible", "Within a month", ...cancel],
          context: { project },
        };
      const summary =
        "Project: " +
        project[0] +
        "\nRequirements: " +
        project[1] +
        "\nTimeline: " +
        project[2];
      return {
        text:
          summary +
          "\n\nAdd this to your contact draft? Nothing will be sent. The form is a simulation.",
        summary,
        context: {},
        choices: ["Start a project"],
      };
    }
    if (/\b(forgot|recover|reset|lost password)\b/.test(q))
      return link(
        "Password recovery is simulated. No email will be sent.",
        "/forgot-password",
        "Forgot Password",
      );
    if (
      /\b(register|sign up|signup|create an account|create account)\b/.test(q)
    )
      return link(
        "Try the sign-up demo with sample details only.",
        "/signup",
        "Sign Up",
      );
    if (/\b(login|log in|sign in|signin)\b/.test(q))
      return link(
        "Use the login page. Never share credentials in chat.",
        "/login",
        "Log In",
      );
    if (/\b(contact|talk to|reach you|enquiry|email)\b/.test(q))
      return link(
        "You can try the project form. It validates locally and sends no email.",
        "/#contact",
        "Contact",
      );
    if (/\bhome(page)?\b/.test(q))
      return link("Return to the studio homepage.", "/", "Home");
    if (
      /\b(about us|about techbuddy|what does techbuddy|who are|company)\b/.test(
        q,
      ) ||
      q === "about"
    )
      return link(
        "TechBuddy Labs brings design, software and automation together to build digital products. See the working website and Academy prototypes.",
        "/about",
        "About",
      );
    if (/\b(project|brief|quote|estimate)\b/.test(q))
      return {
        text: "What type of project are you planning? Pick an option or describe your idea.",
        context: { project: [] },
        choices: [...types, "Cancel project"],
      };
    if (/\b(price\w*|pricing|cost\w*|salary|certificat\w*|fees?)\b/.test(q))
      return {
        text: "I don’t have verified prices or salaries. Academy courses and career listings are demos, with no certificates or real applications.",
      };
    const service = services.findIndex((s) => normalize(s.name) === q);
    const matchIndex =
      service < 0 ? terms.findIndex((re) => re.test(q)) : service;
    const topic =
      /\b(jobs?|apply|application process|hiring|roles?|intern\w*|careers?|vacancies|opportunities|openings?)\b/.test(
        q,
      )
        ? "careers"
        : /\b(academy|courses?|learn\w*|lessons?|beginner\w*|progress|study|training|categories)\b/.test(
              q,
            )
          ? "academy"
          : /\b(services?|need|want|business|automate)\b/.test(q)
            ? "services"
            : context.topic;
    if (
      topic === "academy" &&
      /academy|lesson|learn|study|course|train|progress|resume|beginner|start|design|cloud|react|javascript|html|python|css|backend|web|categor|typescript|\bai\b/.test(
        q,
      )
    ) {
      if (/\bcategories\b/.test(q))
        return link(
          "Demo course categories\n• " +
            [...new Set(courses.map((course) => course.category))].join("\n• "),
          "/academy",
          "Explore Academy",
          "academy",
        );
      if (/\b(progress|lesson\w*|resume)\b/.test(q))
        return link(
          "Each demo course has four lessons. Mark one complete to save progress in this browser. Use My Learning to continue or reset it.",
          "/academy#learning",
          "My Learning",
          "academy",
        );
      const beginner = /beginner|start|new to/.test(q);
      const found = courses.filter(
        (c) =>
          (!beginner || c.level === "Beginner") &&
          (!/\b(react|python|css|html|cloud|design|web|ai|backend|typescript|javascript)\b/.test(
            q,
          ) ||
            q.split(" ").some(
              (w) =>
                /^(react|python|css|html|cloud|design|web|ai|backend|typescript|javascript)$/.test(
                  w,
                ) &&
                normalize(c.title + " " + c.category + " " + c.description)
                  .split(" ")
                  .includes(w),
            )),
      );
      const names = found.map((c) => c.title).join("\n• ");
      return link(
        !names
          ? "I couldn’t find that combination. Try the Academy catalogue."
          : (beginner
              ? "Beginner demos · choose the subject you want to practise"
              : "Demo courses by subject") +
              "\n• " +
              names,
        "/academy",
        "Explore Academy",
        "academy",
      );
    }
    if (
      topic === "careers" &&
      /job|career|opportunit|apply|role|vacanc|intern|hiring|opening|frontend|stack|designer|design|react|python|automation|engineering|figma|developer|application/.test(
        q,
      )
    ) {
      if (/\b(apply|application)\b/.test(q))
        return link(
          "Choose View Role, then Open Demo Application. Use sample details only. No application is sent.",
          "/careers#opportunities",
          "View demo roles",
          "careers",
        );
      const keywords = q
        .split(" ")
        .filter((w) =>
          /^(frontend|stack|designer|design|react|python|automation|internship|intern|ai|engineering|figma|developer)$/.test(
            w,
          ),
        );
      const match = roles.filter((r) =>
        keywords.every((w) =>
          normalize([r.title, r.type, r.department, ...r.skills].join(" "))
            .split(" ")
            .includes(w),
        ),
      );
      return link(
        match.length
          ? "Demo roles only\n• " + match.map((r) => r.title).join("\n• ")
          : "No matching demo role. Try the full list.",
        "/careers#opportunities",
        "Careers",
        "careers",
      );
    }
    if (matchIndex >= 0) {
      const s = services[matchIndex];
      return {
        ...link(
          s.name + "\n" + s.description,
          "/services?service=" + s.id + "#capabilities",
          "Explore " + s.name,
          "services",
        ),
        choices: [start, "Explore your services"],
      };
    }
    if (topic === "services" && /\b(service\w*|choose|options)\b/.test(q))
      return {
        ...link(
          "What would you like to build? Pick a service for details.",
          "/services",
          "All services",
          "services",
        ),
        choices: services.map((s) => s.name),
      };
    if (/^(hi|hello|hey|help|thanks|thank you)\b/.test(q))
      return {
        text: "Hi! I can help with services, learning, demo roles or a project brief.",
      };
    return {
      text: "I’m a website guide. I couldn’t match that question. Try “beginner courses”, “contact” or choose a topic.",
      choices: options.home,
      context: {},
    };
  },
};
