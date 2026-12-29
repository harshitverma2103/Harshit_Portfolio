import { useEffect, useState } from "react";

// Which section is on screen, and what share of them the visitor has seen.
// Sections opt in with data-section="<nav id>".
export function useCoverage() {
  const [state, setState] = useState({ percent: 0, active: "" });

  useEffect(() => {
    const sections = [...document.querySelectorAll("[data-section]")];
    const seen = new Set();
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          seen.add(entry.target);
          setState({
            percent: Math.round((seen.size / sections.length) * 100),
            active: entry.target.dataset.section,
          });
        }),
      { rootMargin: "-45% 0px -50%" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return state;
}
