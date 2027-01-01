export interface Experience {
  organization: string;
  role: string;
  period: string;
  periodNote?: string;
  kind:
    | "Technology & Strategy"
    | "Data Engineering & Analytics"
    | "Leadership & Technology"
    | "Technology & Business"
    | "Education & Mentorship"
    | "Data Research & Leadership";
  description: string;
  highlights?: string[];
  previous?: { role: string; period: string; description: string }[];
}

// Updated from Farhan's January 2027 brief and detailed December 2026 CV.
export const experience: Experience[] = [
  {
    organization: "ShARE Do Well Do Good (DWDG) UGM",
    role: "Expertise Network Manager — Technology & AI",
    period: "Aug 2026 — Dec 2026",
    kind: "Technology & Strategy",
    description:
      "Developed a three-module Technology & AI consulting curriculum and a hands-on Python analytics guide covering digital maturity, exploratory data analysis, visualization, and predictive modeling. Mentored associates in developing strategic technology consulting recommendations.",
    highlights: ["3 curriculum modules", "13 associates mentored"],
  },
  {
    organization: "RiseIT Consulting",
    role: "Data Engineer",
    period: "Sep 2026 — Nov 2026",
    kind: "Data Engineering & Analytics",
    description:
      "Extracted data using Python, implemented ELT workflows and data validation, and co-developed BigQuery SQL reporting views for a client engagement, supporting revenue and payment analytics.",
    highlights: ["8 source tables", "10 BigQuery SQL views"],
  },
  {
    organization: "Google Developer Groups on Campus UGM",
    role: "Vice President",
    period: "Aug 2025 — Jul 2026",
    kind: "Leadership & Technology",
    description:
      "Co-led a university technology community, coordinated cross-functional teams and technology events, and guided member teams in developing hackathon projects and collaborative prototypes.",
    highlights: [
      "24 core team members",
      "460+ community members",
      "12 technology events",
      "15+ hackathon projects guided",
    ],
    previous: [
      {
        role: "Hustler / Product Manager",
        period: "Dec 2024 — Jun 2025",
        description:
          "Led project planning, scope management, task delegation, and cross-functional collaboration for the APAC Google Solution Challenge.",
      },
    ],
  },
  {
    organization: "OmahTI UGM",
    role: "Senior Member, Data Science & AI · Senior Staff, Business Management",
    period: "Nov 2024 — Dec 2026",
    periodNote: "End date provisional",
    kind: "Technology & Business",
    description:
      "Contributed to machine learning initiatives, business analytics, pricing strategies, and client relationship management while mentoring junior members across technical and business activities.",
    previous: [
      {
        role: "Project Manager · Coordinator of Problem Tester, Data Royale 2025",
        period: "Jan — Dec 2025",
        description:
          "Managed technology projects, validated Kaggle competition pipelines, and developed baseline notebooks covering data preprocessing, exploratory analysis, and predictive modeling.",
      },
    ],
  },
  {
    organization: "Himpunan Mahasiswa Ilmu Komputer UGM",
    role: "Data Science & AI Material Division",
    period: "Jul — Aug 2025",
    kind: "Education & Mentorship",
    description:
      "Developed and delivered introductory Python, data science, and machine learning materials for Computer Science Expo 2025, making technical concepts accessible to high school students.",
    highlights: ["80+ high school students taught"],
  },
  {
    organization: "BEM KM UGM",
    role: "Data Research Lead — Department of Research and Development",
    period: "Mar — Dec 2025",
    kind: "Data Research & Leadership",
    description:
      "Led a team of data analysts in publishing research on public sentiment toward legislative changes and national poverty-line forecasting. Managed internal surveys to support organizational research and evidence-based decision-making.",
    highlights: [
      "6 data analysts led",
      "2 Gamadata studies",
      "150+ average likes per Instagram post",
    ],
  },
];
