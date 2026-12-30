import { useEffect, useState } from "react";

// The id of the section on screen. Sections opt in with data-section="<nav id>".
export function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.dataset.section);
        }),
      { rootMargin: "-45% 0px -50%" },
    );
    document.querySelectorAll("[data-section]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return active;
}
