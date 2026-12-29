import { useState } from "react";
import { navLinks, profile } from "../../data/profile";
import { useCoverage } from "../../hooks/useCoverage";
import "./styles.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { percent, active } = useCoverage();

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
        </ul>
        <span className="cov" title="Share of sections you have visited">
          <i style={{ "--p": percent }} />
          <span>{percent}% covered</span>
        </span>
        <button
          type="button"
          className="menu-btn"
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
