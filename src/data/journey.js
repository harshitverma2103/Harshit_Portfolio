import internArt from "../assets/art/bd-0.webp";
import freelanceArt from "../assets/art/bd-1.webp";
import mimArt from "../assets/art/bd-2.webp";
import idreamArt from "../assets/art/bd-3.webp";

// One entry per milestone, oldest first. Give the job you hold now `current: true`.
export const jobs = [
  {
    company: "Quaprix Technologies",
    color: "var(--yellow)",
    art: internArt,
    dates: "Jun 2024 to Aug 2024",
    role: "Automation Engineer Intern",
    work: [
      "Developed Playwright-based automation scripts.",
      "Covered regression workflows for core application features.",
      "Reduced repetitive manual validation effort.",
    ],
    highlight: ["Playwright", "regression automation"],
  },
  {
    company: "Quaprix Technologies",
    color: "var(--lav)",
    art: freelanceArt,
    dates: "Aug 2024 to Dec 2024",
    role: "Automation Engineer (Freelance)",
    work: [
      "Delivered Playwright-based UI automation scripts for 4+ client projects.",
      "Improved test repeatability and regression confidence.",
    ],
    highlight: ["4+", "client projects with UI automation"],
  },
  {
    company: "MiM-Essay",
    color: "var(--orange)",
    art: mimArt,
    dates: "Jan 2025 to May 2026",
    role: "QA Engineer | Automation Tester",
    location: "Delhi, India | On-site",
    work: [
      "Expanded Playwright coverage for WhatsApp CRM workflows and cut regression cycles by 50%.",
      "Identified 70+ critical defects across 5+ release cycles.",
      "Explored AI-driven message generation, scheduling and follow-ups.",
    ],
    highlight: ["100+", "test cases across CRM modules"],
  },
  {
    company: "iDreamCareer",
    color: "var(--yellow)",
    art: idreamArt,
    dates: "Jun 2026 to present",
    role: "QA Engineer",
    location: "Delhi, India | Hybrid",
    current: true,
    work: [
      "Built Playwright automation coverage for the assessment module.",
      "Validate API responses in Postman and business rules in MongoDB.",
      "Support scheduled test runs in GitHub Actions and investigate pipeline failures.",
    ],
    highlight: ["Assessment module", "covered with Playwright automation"],
  },
];
