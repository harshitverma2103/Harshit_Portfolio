// Everything about you that appears in more than one place.
export const profile = {
  name: "Harshit Verma",
  headline: "Hey, I'm Harshit!",
  tagline: "I break things so users don't have to.",
  // The first things a recruiter reads, beside the robot.
  role: "QA Automation Engineer",
  experience: "2.5+ Years of Experience",
  stack: ["Playwright + JavaScript", "Selenium + Java", "API Testing + Postman", "SQL + MongoDB"],
  // The strip under the robot. Every figure is on the resume, under MiM-Essay.
  proofFrom: "Results at MiM-Essay",
  proof: [
    ["70+", "critical defects found"],
    ["100+", "test cases executed"],
    ["50%", "shorter regression cycles"],
    ["45%", "less manual testing effort"],
  ],
  // Shown as a small badge above the headline. Set to "" to hide it.
  availability: "Available, 30-day notice",
  resumeUrl: "https://drive.google.com/file/d/1xKbW3wcQmpn3gCwDll_tzdvUIE7-ydNT/view?usp=sharing",
  email: "harshitverma2103@gmail.com",
  phone: "+91 8445260212",
  location: "Delhi NCR, India",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/harshitverma2103" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/harshit2103/" },
  { label: "X", href: "https://x.com/Harshit56879251" },
];

// Same order as the sections in App.jsx.
export const navLinks = [
  { id: "about", label: "About" },
  { id: "journey", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "toolbox", label: "Skills" },
  { id: "automation", label: "Labs" },
  { id: "log", label: "Bug log" },
  { id: "contact", label: "Contact" },
];
