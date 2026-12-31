import { useEffect, useRef, useState } from "react";
import idleArt from "../../assets/art/idle.webp";
import { jobs } from "../../data/journey";
import { results } from "../../data/results";
import { prefersStill } from "../../hooks/motion";
import Bug from "../Bug";
import "./styles.css";

const LAST = jobs.length - 1;

// Every result sits under the job it came from, newest job first.
const resultsByJob = jobs
  .map((job) => ({ ...job, results: results.filter((r) => r.where === job.company) }))
  .filter((job) => job.results.length > 0)
  .reverse();

export default function Journey() {
  const [chosen, setChosen] = useState(null); // the one job whose card is showing, if any
  const [at, setAt] = useState(() => (prefersStill() ? LAST : 0)); // the building Repro stands by
  const [walking, setWalking] = useState(false);
  const tripRef = useRef(null);
  const streetRef = useRef(null);
  const cardRef = useRef(null);
  const tabRefs = useRef([]);

  const walkTo = (i) => {
    setWalking(i !== at && !prefersStill());
    setAt(i);
  };

  // Repro walks to the current job when the street first scrolls into view.
  useEffect(() => {
    if (prefersStill()) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        setWalking(true);
        setAt(LAST);
      },
      { threshold: 0.5 },
    );
    seen.observe(streetRef.current);
    return () => seen.disconnect();
  }, []);

  // Bring a newly opened card fully on screen, once the street has finished making room for it.
  useEffect(() => {
    if (chosen === null) return;
    const card = cardRef.current;
    Promise.all(tripRef.current.getAnimations().map((a) => a.finished)).then(
      () => card.isConnected && card.scrollIntoView({ block: "nearest" }),
      () => {}, // closed again before it finished
    );
  }, [chosen]);

  // Choosing a company shows its card. Choosing it again puts the card away.
  const choose = (i) => {
    walkTo(i);
    setChosen(chosen === i ? null : i);
  };

  const close = (i) => {
    setChosen(null);
    tabRefs.current[i].focus({ preventScroll: true });
  };

  return (
    <section className="band journey" id="journey" data-section="journey">
      <div className="in">
        <div
          className={`trip${chosen === null ? "" : " open"}`}
          ref={tripRef}
          style={{ "--n": jobs.length }}
        >
          <div className="jh">
            <p className="kick">Experience</p>
            <h2>How I got here</h2>
            <p className="lead">Three companies, July 2024 to today.</p>
            <p className="note">Choose a company to see what I did there.</p>
          </div>

          <div className="street" ref={streetRef} style={{ "--at": at }}>
            <ol className="stops">
              {jobs.map((job, i) => (
                <li key={job.dates} style={{ "--c": job.color }}>
                  <button
                    type="button"
                    className="stop"
                    ref={(tab) => {
                      tabRefs.current[i] = tab;
                    }}
                    aria-expanded={chosen === i}
                    onClick={() => choose(i)}
                  >
                    <img src={job.art} alt="" width="800" height="640" loading="lazy" />
                    <span>
                      <b>{job.company}</b>
                      <span className="r">{job.role}</span>
                      <span className="when">{job.dates}</span>
                      {job.current && <span className="here">Current</span>}
                    </span>
                  </button>
                  {chosen === i && (
                    <div className="job" ref={cardRef}>
                      <p className="win">
                        <b>{job.highlight[0]}</b>
                        {job.highlight[1]}
                      </p>
                      <div>
                        <h3>What I did at {job.company}</h3>
                        {job.location && <p className="l">{job.location}</p>}
                        <ul>
                          {job.work.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                      <button
                        type="button"
                        className="close"
                        aria-label="Close"
                        onClick={() => close(i)}
                      >
                        <span aria-hidden="true">×</span>
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ol>
            <img
              className={`van${walking ? " walk" : ""}`}
              src={idleArt}
              alt=""
              width="700"
              height="860"
              onTransitionEnd={() => setWalking(false)}
            />
          </div>
        </div>

        <h3 className="results-title">Results from each role</h3>
        <div className="test-run">
          <p className="test-run-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            career-results.spec.js
          </p>
          {resultsByJob.map((job) => (
            <div className="role-results" key={job.company}>
              <div className="from">
                <img src={job.art} alt="" width="800" height="640" loading="lazy" />
                <div>
                  <h4>{job.company}</h4>
                  <p>
                    <b>{job.role}</b> <span className="when">{job.dates}</span>
                  </p>
                </div>
              </div>
              <dl className="results">
                {job.results.map(({ figure, what, how }) => (
                  <div key={what}>
                    <dt>{figure}</dt>
                    <dd>
                      {what}
                      <span>{how}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <Bug id="regress" />
      </div>
    </section>
  );
}
