import idleArt from "../../assets/art/idle.webp";
import { featured, frameworks, selfTest } from "../../data/frameworks";
import "./styles.css";

const published = frameworks.filter((f) => f.repo);

export default function Projects() {
  return (
    <section className="band projects" id="projects" data-section="projects">
      <div className="in">
        <p className="kick">Projects</p>
        <h2>On the test bench</h2>
        <article className="feat">
          <div className="art">
            <img src={featured.art} alt={featured.alt} width="1000" height="700" loading="lazy" />
          </div>
          <div className="body">
            <p className="feat-where">{featured.where}</p>
            <h3>{featured.name}</h3>
            <p>{featured.about}</p>
            <div className="tags">
              {featured.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
            <p className="feat-result">
              <b>{featured.result[0]}</b>
              {featured.result[1]}
            </p>
          </div>
          <dl className="study">
            {featured.study.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </article>
        <h3 className="fws-title">Code you can open</h3>
        <div className={`fws${published.length === 1 ? " solo" : ""}`}>
          {published.map((f) => (
            <article key={f.name} className="fw" style={{ "--c": f.color }}>
              <div className="art">
                <img src={f.art} alt={f.alt} width="1000" height="700" loading="lazy" />
              </div>
              <div className="body">
                <h3>{f.name}</h3>
                <p>{f.about}</p>
                <div className="tags">
                  {f.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
                <a className="btn" href={f.repo} target="_blank" rel="noopener noreferrer">
                  View repository
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="self">
          <img src={idleArt} alt="" width="700" height="860" loading="lazy" />
          <span>
            <b>And this page gets tested too.</b> Six checks run live in the Automation lab, and a
            Playwright suite runs in GitHub Actions on every change.
            <span className="self-links">
              {selfTest.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              ))}
            </span>
          </span>
          <a className="btn alt" href="#automation">
            Run them
          </a>
        </div>
      </div>
    </section>
  );
}
