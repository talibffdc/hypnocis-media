export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ProcessContent {
  tag: string;
  title: string;
  steps: ProcessStep[];
}

export const processContent: ProcessContent = {
  tag: "Our process",
  title: "A simple, clear process",
  steps: [
    {
      number: "01",
      title: "Discover",
      description: "We learn your business, audience, and growth bottlenecks.",
      deliverable: "Deliverable: Audit & audience blueprint",
    },
    {
      number: "02",
      title: "Strategy",
      description: "A tailored roadmap and channel plan you approve first.",
      deliverable: "Deliverable: Funnel & budget roadmap",
    },
    {
      number: "03",
      title: "Build",
      description: "Creative assets, tracking architecture, and high-speed web pages.",
      deliverable: "Deliverable: Creative & telemetry assets",
    },
    {
      number: "04",
      title: "Launch",
      description: "Go live with verified attribution and end-to-end monitoring.",
      deliverable: "Deliverable: Live campaigns & tracking",
    },
    {
      number: "05",
      title: "Optimise & Scale",
      description: "We iterate weekly on analytics to compound what works.",
      deliverable: "Deliverable: Weekly ROAS & scaling sprints",
    },
  ],
};
