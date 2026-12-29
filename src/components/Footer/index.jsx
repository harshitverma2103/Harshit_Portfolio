import { profile, socials } from "../../data/profile";
import "./styles.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="in">
        <span>
          © {new Date().getFullYear()} {profile.name}. {profile.tagline}
        </span>
        {socials.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        ))}
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}
