export const site = {
  name: "Anjula Nadeeshan",
  role: "Full-Stack Developer",
  tagline:
    "I build SaaS and e-commerce apps with React, Next.js, Node.js and Laravel.",
  badge: "IEEE CS SBC UOJ Chairperson",
  availability: "Open to internships and roles",
  location: "Gampaha, Sri Lanka",
  // Set NEXT_PUBLIC_SITE_URL once the domain is connected.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "anjulanadeeshan2002@gmail.com",
  github: "anjulanadeeshan",
  linkedin: "https://linkedin.com/in/anjulanadeeshan" as string | null,
  cv: {
    path: "/cv/Anjula-Nadeeshan-CV.pdf",
    fileName: "Anjula-Nadeeshan-CV.pdf",
  },
};

export const hasCv = process.env.NEXT_PUBLIC_HAS_CV === "true";

export const details: { label: string; value: string; href?: string }[] = [
  { label: "Location", value: site.location },
  { label: "Education", value: "University of Jaffna" },
  { label: "Degree", value: "BSc (Hons) in Computer Science" },
  { label: "Expected graduation", value: "2027" },
  { label: "Current focus", value: "Full-stack development" },
  { label: "Currently learning", value: "DevOps, CI/CD and deployments" },
  { label: "Availability", value: site.availability, href: "/#contact" },
];

export const facts = [
  "Computer Science undergraduate",
  "Gampaha, Sri Lanka",
  "IEEE CS Chairperson",
];
