export interface TeamMember {
  id: string;
  name: string;
  role: string;
  initials: string;
}

export interface TeamContent {
  tag: string;
  title: string;
  subtitle: string;
  members: TeamMember[];
}

export const teamContent: TeamContent = {
  tag: "Leadership",
  title: "Meet the founders behind Hypnocis Media",
  subtitle:
    "Direct founder involvement on every client account, from strategy to execution.",
  members: [
    {
      id: "harsha-pandey",
      name: "Harsha Pandey",
      role: "CEO and Co-founder",
      initials: "HP",
    },
    {
      id: "atharv-pathak",
      name: "Atharv Pathak",
      role: "Co-founder",
      initials: "AP",
    },
  ],
};
