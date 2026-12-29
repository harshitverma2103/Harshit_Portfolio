import { bugs } from "../../data/bugs";
import { results } from "../../data/results";
import { usePlayground } from "../../context/playground";
import "./styles.css";

export default function BugLog() {
  const { caught } = usePlayground();

  return (
    <section className="band dark" id="log" data-section="log">
      <div className="in">
        <h2>Bug hunter&apos;s log</h2>
        <p className="lead">
          Five species are loose on this page. Catch them all.{" "}
          <b>
            {caught.length === bugs.length
              ? "All 5 caught. You should work in QA."
              : `${caught.length} of ${bugs.length} caught.`}
          </b>
        </p>
        <div className="jars">
          {bugs.map((bug) => {
            const got = caught.includes(bug.id);
            return (
              <article
                key={bug.id}
                className={`jar${got ? " in-jar" : ""}`}
                style={{ "--c": bug.color }}
              >
                <img src={bug.art} alt="" width="700" height="600" />
                <h3>{bug.name}</h3>
                <p>{bug.habit}</p>
                <p>
                  <b>To catch it:</b> {bug.trap}
                </p>
                <span className="st">{got ? "Caught!" : "Still at large"}</span>
              </article>
            );
          })}
        </div>
        <h3 className="results-title">Results from the field</h3>
        <dl className="results">
          {results.map(({ figure, what, where }) => (
            <div key={what}>
              <dt>{figure}</dt>
              <dd>
                {what}
                <small>{where}</small>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
