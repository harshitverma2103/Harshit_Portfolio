import bugArt from "../../assets/art/bug-null.webp";
import netArt from "../../assets/art/net.webp";
import "./styles.css";

export default function About() {
  return (
    <section className="band about" id="about" data-section="about">
      <div className="in">
        <h2 className="kick">About me</h2>
        <p className="say">
          I&apos;m a QA engineer. For <mark>2.5+ years</mark> I&apos;ve been
          finding the <img src={bugArt} alt="bugs" width="700" height="600" />{" "}
          your users never should, <mark className="w">by hand</mark> and{" "}
          <mark className="w">by automation</mark>, across the UI, the API and
          the database.
        </p>
        <div className="facts">
          <div>
            <h3>Why testing</h3>
            <p>
              I enjoy testing because I like finding out why something isn&apos;t
              working as expected. It could be a button, an API response or data
              that isn&apos;t saved correctly. I keep checking until I understand
              what went wrong and where.
            </p>
          </div>
          <div>
            <h3>Where it started</h3>
            <p>
              I completed a B.Sc. in Mathematics at Dr. Bhimrao Ambedkar University, Agra (2020–2023), and trained in Core Java at Trisect Institute. That was my first step towards programming and a career in software testing.
            </p>
          </div>
          <img
            src={netArt}
            alt="Repro holding a bug net"
            width="1200"
            height="1200"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
