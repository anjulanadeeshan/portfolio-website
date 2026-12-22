export type Branch = "Leadership" | "Projects" | "Education";
export type Entry = {
  title: string;
  place: string;
  period: string;
  description: string;
  branch: Branch;
  current?: boolean; // the role shown as "Current"
};

// Newest first. The branch of the last entry becomes the main line, and the others grow out of it.
// TODO(Anjula): add what you have done as chairperson (events, members) and any internship or freelance work.
export const experience: Entry[] = [
  {
    title: "Chairperson",
    place: "IEEE Computer Society Student Branch Chapter, University of Jaffna",
    period: "Jan 2026 – present",
    description: "Leading the student chapter.",
    branch: "Leadership",
    current: true,
  },
  {
    title: "Frontend developer, team project",
    place: "Warehouse Management System",
    period: "2026",
    description:
      "Worked through pull requests with a team on a React + TypeScript client and a Laravel API.",
    branch: "Projects",
  },
  {
    title: "Website for a local business",
    place: "Salon Vindy, Gampaha",
    period: "2026",
    description: "Built and redesigned a mobile-first site that is live for the salon.",
    branch: "Projects",
  },
  {
    title: "BSc (Hons) in Computer Science",
    place: "University of Jaffna",
    period: "2023 – expected 2027",
    description: "Studying computer science alongside building web projects.",
    branch: "Education",
  },
];
