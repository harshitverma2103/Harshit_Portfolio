import idleArt from "../../assets/art/idle.webp";
import { featured, frameworks } from "../../data/frameworks";
import "./styles.css";

export default function Projects() {
  return (
    <section className="band projects" id="projects" data-section="projects">
      <div className="in">
        <h2>On the test bench</h2>
        <article className="feat">
          <div className="art">
            <img src={featured.art} alt={featured.alt} width="1000" height="700" loading="lazy" />
          </div>
          <div className="body">
            <h3>{featured.name}</h3>
            <p>{featured.about}</p>
            <ul>
              {featured.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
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
        </article>
        <h3 className="fws-title">Frameworks</h3>
        <p>One for each kind of trouble.</p>
        <div className="fws">
          {frameworks.map((f) => (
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
                {f.repo ? (
                  <a className="btn" href={f.repo} target="_blank" rel="noopener noreferrer">
                    View repository
                  </a>
                ) : (
                  <span className="soon">Repository link coming soon</span>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="self">
          <img src={idleArt} alt="" width="700" height="860" loading="lazy" />
          <span>
            <b>And this page tests itself.</b> Six checks run live in the Automation lab.
          </span>
          <a className="btn alt" href="#automation">
            Run them
          </a>
        </div>
      </div>
    </section>
  );
}
