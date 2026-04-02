export type Difficulty = "Easy" | "Medium" | "Hard";

export type Question = {
  id: string;
  text: string;
  difficulty: Difficulty;
  category: string;
};

export type Role = {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  questions: Question[];
};

export const roles: Role[] = [
  {
    id: "software-engineer",
    title: "Software Engineer",
    description: "Technical and behavioral questions for software development roles",
    icon: "monitor",
    color: "blue",
    questions: [
      {
        id: "se-1",
        text: "Tell me about a challenging technical problem you solved and how you approached it.",
        difficulty: "Medium",
        category: "Problem Solving",
      },
      {
        id: "se-2",
        text: "Explain the difference between REST and GraphQL APIs. When would you use each?",
        difficulty: "Medium",
        category: "Technical",
      },
      {
        id: "se-3",
        text: "How do you approach code reviews? What do you look for?",
        difficulty: "Easy",
        category: "Process",
      },
      {
        id: "se-4",
        text: "Describe a time when you had to refactor a large codebase. What was your strategy?",
        difficulty: "Hard",
        category: "Technical",
      },
      {
        id: "se-5",
        text: "How do you ensure the reliability and performance of your applications?",
        difficulty: "Medium",
        category: "Technical",
      },
      {
        id: "se-6",
        text: "Tell me about a time you disagreed with a technical decision. How did you handle it?",
        difficulty: "Medium",
        category: "Behavioral",
      },
      {
        id: "se-7",
        text: "How do you stay up to date with new technologies and industry trends?",
        difficulty: "Easy",
        category: "Growth",
      },
      {
        id: "se-8",
        text: "Describe your approach to writing tests. How do you decide what to test?",
        difficulty: "Medium",
        category: "Quality",
      },
    ],
  },
  {
    id: "product-manager",
    title: "Product Manager",
    description: "Strategy, execution, and leadership questions for PM roles",
    icon: "clipboard-list",
    color: "purple",
    questions: [
      {
        id: "pm-1",
        text: "How do you prioritize features when you have limited engineering resources?",
        difficulty: "Medium",
        category: "Prioritization",
      },
      {
        id: "pm-2",
        text: "Describe a product you launched from ideation to delivery. What was your process?",
        difficulty: "Hard",
        category: "Execution",
      },
      {
        id: "pm-3",
        text: "How do you gather and incorporate user feedback into your product roadmap?",
        difficulty: "Easy",
        category: "User Research",
      },
      {
        id: "pm-4",
        text: "Tell me about a time a product launch failed. What did you learn?",
        difficulty: "Hard",
        category: "Behavioral",
      },
      {
        id: "pm-5",
        text: "How would you define and measure success for a new feature?",
        difficulty: "Medium",
        category: "Metrics",
      },
      {
        id: "pm-6",
        text: "How do you align engineering, design, and business stakeholders around a product vision?",
        difficulty: "Hard",
        category: "Leadership",
      },
      {
        id: "pm-7",
        text: "Walk me through how you would design a product for a market you're not familiar with.",
        difficulty: "Hard",
        category: "Strategy",
      },
      {
        id: "pm-8",
        text: "How do you handle a situation where business goals conflict with user needs?",
        difficulty: "Medium",
        category: "Decision Making",
      },
    ],
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    description: "Analytics, ML, and statistical reasoning for data science roles",
    icon: "bar-chart-2",
    color: "green",
    questions: [
      {
        id: "ds-1",
        text: "Walk me through your process for approaching a new data science problem.",
        difficulty: "Medium",
        category: "Process",
      },
      {
        id: "ds-2",
        text: "How do you handle missing or imbalanced data in a dataset?",
        difficulty: "Medium",
        category: "Technical",
      },
      {
        id: "ds-3",
        text: "Explain the bias-variance tradeoff and how you manage it in practice.",
        difficulty: "Hard",
        category: "Technical",
      },
      {
        id: "ds-4",
        text: "Describe a project where your model did not perform as expected. What did you do?",
        difficulty: "Hard",
        category: "Behavioral",
      },
      {
        id: "ds-5",
        text: "How do you communicate complex analytical findings to non-technical stakeholders?",
        difficulty: "Easy",
        category: "Communication",
      },
      {
        id: "ds-6",
        text: "What metrics would you use to evaluate a recommendation system?",
        difficulty: "Hard",
        category: "Technical",
      },
      {
        id: "ds-7",
        text: "How do you validate that your model is not overfitting?",
        difficulty: "Medium",
        category: "Technical",
      },
      {
        id: "ds-8",
        text: "Describe the steps you take to ensure reproducibility in your experiments.",
        difficulty: "Medium",
        category: "Process",
      },
    ],
  },
  {
    id: "ux-designer",
    title: "UX Designer",
    description: "Design thinking, research, and user experience questions",
    icon: "palette",
    color: "orange",
    questions: [
      {
        id: "ux-1",
        text: "Walk me through your design process from research to final deliverables.",
        difficulty: "Medium",
        category: "Process",
      },
      {
        id: "ux-2",
        text: "Tell me about a time you had to advocate for the user against business pressure.",
        difficulty: "Medium",
        category: "Behavioral",
      },
      {
        id: "ux-3",
        text: "How do you handle feedback and critique on your designs?",
        difficulty: "Easy",
        category: "Collaboration",
      },
      {
        id: "ux-4",
        text: "Describe a project where user testing revealed unexpected insights. What changed?",
        difficulty: "Hard",
        category: "Research",
      },
      {
        id: "ux-5",
        text: "How do you balance user needs with technical constraints?",
        difficulty: "Medium",
        category: "Problem Solving",
      },
      {
        id: "ux-6",
        text: "How do you ensure your designs are accessible to all users?",
        difficulty: "Medium",
        category: "Accessibility",
      },
      {
        id: "ux-7",
        text: "How do you decide between qualitative and quantitative research methods?",
        difficulty: "Hard",
        category: "Research",
      },
      {
        id: "ux-8",
        text: "Tell me about a design decision you made that had a measurable impact.",
        difficulty: "Hard",
        category: "Impact",
      },
    ],
  },
  {
    id: "devops-engineer",
    title: "DevOps Engineer",
    description: "Infrastructure, CI/CD, and reliability engineering questions",
    icon: "settings-2",
    color: "slate",
    questions: [
      {
        id: "do-1",
        text: "Describe how you would design a CI/CD pipeline for a large-scale application.",
        difficulty: "Hard",
        category: "Technical",
      },
      {
        id: "do-2",
        text: "How do you handle a production outage? Walk me through your incident response process.",
        difficulty: "Hard",
        category: "Reliability",
      },
      {
        id: "do-3",
        text: "What is infrastructure as code and how have you used it in practice?",
        difficulty: "Medium",
        category: "Technical",
      },
      {
        id: "do-4",
        text: "How do you approach monitoring and observability in distributed systems?",
        difficulty: "Medium",
        category: "Monitoring",
      },
      {
        id: "do-5",
        text: "Explain the tradeoffs between containers and virtual machines. When would you use each?",
        difficulty: "Medium",
        category: "Technical",
      },
      {
        id: "do-6",
        text: "How do you manage secrets and sensitive configuration in production?",
        difficulty: "Easy",
        category: "Security",
      },
      {
        id: "do-7",
        text: "Describe a time you improved deployment frequency or reliability. What did you change?",
        difficulty: "Hard",
        category: "Behavioral",
      },
      {
        id: "do-8",
        text: "How do you approach capacity planning and auto-scaling for a growing application?",
        difficulty: "Hard",
        category: "Technical",
      },
    ],
  },
];

export function getRoleById(id: string): Role | undefined {
  return roles.find((r) => r.id === id);
}

export function getQuestionById(
  roleId: string,
  questionId: string
): Question | undefined {
  const role = getRoleById(roleId);
  return role?.questions.find((q) => q.id === questionId);
}

export const difficultyColors: Record<Difficulty, string> = {
  Easy: "bg-emerald-100 text-emerald-700",
  Medium: "bg-amber-100 text-amber-700",
  Hard: "bg-red-100 text-red-700",
};
