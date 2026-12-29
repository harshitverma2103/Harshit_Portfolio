import bugArt from "../../assets/art/bug-null.webp";
import netArt from "../../assets/art/net.webp";
import "./styles.css";

export default function About() {
  return (
    <section className="band about" id="about" data-section="about">
      <div className="in">
        <h2 className="sr-only">About me</h2>
        <p className="say">
          I&apos;m a QA engineer. For <mark>2.5+ years</mark> I&apos;ve been finding the{" "}
          <img src={bugArt} alt="bugs" width="700" height="600" /> your users never should,{" "}
          <mark className="w">by hand</mark> and <mark className="w">by automation</mark>, across
          the UI, the API and the database.
        </p>
        <div className="facts">
          <div>
            <h3>Why testing</h3>
            <p>
              A bug rarely stays in one place. I like following it from the button someone clicked
              down to the record that was never saved. Lately that includes AI-driven features,
              where the right answer isn&apos;t always the same one twice.
            </p>
          </div>
          <div>
            <h3>Where it started</h3>
            <p>
              A B.Sc. in Mathematics from Dr. Bhimrao Ambedkar University, Agra (2020 to 2023), with
              Core Java training at Trisect Institute along the way. Maths taught me to distrust any
              claim without a proof, which is most of the job.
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
