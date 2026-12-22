
export type Experience = {
  role: string;
  company?: string;
  duration: string;
  description?: string;
};

export const experiences: Experience[] = [
  {
    role: "Web Lead",
    company: "Compassion Crew",
    duration: "Jun 2026 – Sep 2026",
    description: "Built and managed the website, and organized technical talks.",
  },
  {
    role: "Full Stack Dev",
    company: "SheBuilds Bangalore",
    duration: "Feb 2026 – Sep 2026",
    description:
      "Lead development of the community platform and manage event technology and digital infrastructure.",
  },
  {
    role: "App Developer",
    company: "Vayu Aarambh",
    duration: "Jan 2026 – May 2026",
    description:
      "Built AQI Buddy, implementing its Flutter app, FastAPI backend, authentication, and real-time AQI data flows.",
  },
  {
    role: "Full Stack Dev",
    company: "Nuericorn Syndicate",
    duration: "Sept 2025 – Jan 2026",
    description:
      "Designed system architecture, documented workflows, and developed the landing page UI.",
  },
];
