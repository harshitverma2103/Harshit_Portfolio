import { bugs } from "../../data/bugs";
import { usePlayground } from "../../context/playground";
import "./styles.css";

export default function BugLog() {
  const { caught } = usePlayground();

  return (
    <section className="band dark" id="log" data-section="log">
      <div className="in">
        <p className="kick">Bug log</p>
        <h2>Bug hunter&apos;s log</h2>
        <p className="lead">
          {caught.length === bugs.length ? (
            <b>All five caught. You should work in QA.</b>
          ) : (
            <>
              Five species are loose on this page. Catch them all.{" "}
              <b>{`${caught.length} of ${bugs.length} caught.`}</b>
            </>
          )}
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
      </div>
    </section>
  );
}
