import { useRef, useState } from "react";
import waveArt from "../../assets/art/wave.webp";
import { profile } from "../../data/profile";
import { usePlayground } from "../../context/playground";
import Bug from "../Bug";
import "./styles.css";

const WEB3FORMS_ACCESS_KEY = "1f816557-8ba9-4651-ae0b-184e5dad20ef"; // Web3Forms public access key

const STATUS = {
  "": "",
  SENDING: "Sending your message.",
  SUCCESS: "Thank you for reaching out! I'll be in touch soon.",
  ERROR: "Something went wrong. Please try again later, or email me directly.",
};

export default function Contact() {
  const formRef = useRef(null);
  const sending = useRef(false);
  const [status, setStatus] = useState("");
  const { message, setMessage } = usePlayground();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // A ref, not state: two submits in the same instant must not both get through.
    if (sending.current) return;
    sending.current = true;
    setStatus("SENDING");
    const formData = new FormData(formRef.current);
    formData.set("access_key", WEB3FORMS_ACCESS_KEY);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      if (result.success) {
        setStatus("SUCCESS");
        formRef.current.reset();
        setMessage("");
      } else {
        setStatus("ERROR");
      }
    } catch {
      setStatus("ERROR");
    } finally {
      sending.current = false;
    }
  };

  return (
    <section className="band contact" id="contact" data-section="contact">
      <div className="in">
        <div className="cg">
          <div>
            <p className="kick">Contact</p>
            <h2>Let&apos;s build quality software together</h2>
            <p className="lead">A role, an idea, or a bug you found on this page.</p>
            <p className="reach">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
              <span>{profile.location}</span>
            </p>
            <img
              src={waveArt}
              alt="Repro waving with a happy face"
              width="1100"
              height="1200"
              loading="lazy"
            />
          </div>
          <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
            <label htmlFor="name">
              Name
              <input id="name" type="text" name="name" autoComplete="name" required />
            </label>
            <label htmlFor="email">
              Email
              <input id="email" type="email" name="email" autoComplete="email" required />
            </label>
            <label htmlFor="message">
              Message
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>
            {/* Honeypot for spam protection */}
            <input
              type="checkbox"
              name="botcheck"
              hidden
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <button type="submit" className="btn" disabled={status === "SENDING"}>
              Send message
            </button>
            <p className={`status ${status.toLowerCase()}`} role="status">
              {STATUS[status]}
            </p>
          </form>
        </div>
        <Bug id="null" style={{ right: "2%", top: "-30px" }} />
      </div>
    </section>
  );
}
