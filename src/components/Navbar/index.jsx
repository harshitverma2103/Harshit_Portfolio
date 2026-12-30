import { useState } from "react";
import { navLinks, profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";
import "./styles.css";

const resume = { href: profile.resumeUrl, target: "_blank", rel: "noopener noreferrer" };

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  return (
    <nav className="nav" aria-label="Main">
      <div>
        <a className="logo" href="#home">
          {profile.name}
        </a>
        <ul id="nav-links" className={open ? "open" : undefined}>
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={active === id ? "on" : undefined}
                aria-current={active === id ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
          {/* Phones have no room for the button, so the menu carries it. */}
          <li className="menu-resume">
            <a {...resume} onClick={() => setOpen(false)}>
              Resume
            </a>
          </li>
        </ul>
        <a className="btn nav-resume" {...resume}>
          Resume
        </a>
        <button
          type="button"
          className="btn y menu-btn"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
      </div>
    </nav>
  );
}
