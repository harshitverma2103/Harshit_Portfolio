import { useCallback, useEffect, useRef, useState } from "react";
import roadArt from "../../assets/art/road.webp";
import idleArt from "../../assets/art/idle.webp";
import { buildingBoxes, jobs, milestoneStops, roadPath } from "../../data/journey";
import { prefersStill } from "../../hooks/motion";
import Bug from "../Bug";
import RoadSegment from "./RoadSegment";
import "./styles.css";

const clamp = (n) => Math.max(0, Math.min(1, n));
const LAST = milestoneStops.length - 1;

// A point on the road, as percentages of the picture, for t from 0 to 1.
const pointAt = (t) => {
  const f = clamp(t) * (roadPath.length - 1);
  const i = Math.min(roadPath.length - 2, Math.floor(f));
  return [0, 1].map((n) => roadPath[i][n] + (roadPath[i + 1][n] - roadPath[i][n]) * (f - i));
};

const reached = (t) => milestoneStops.reduce((at, stop, i) => (t >= stop - 0.03 ? i : at), 0);

export default function Journey() {
  const roadRef = useRef(null);
  const reproRef = useRef(null);
  const walk = useRef({ at: 0, goal: 0, frame: 0, picked: false });
  const [active, setActive] = useState(0);

  const paint = useCallback(() => {
    const road = roadRef.current;
    const [x, y] = pointAt(walk.current.at);
    reproRef.current.style.transform = `translate(${(x * road.clientWidth) / 100}px, ${(y * road.clientHeight) / 100}px)`;
    setActive(reached(walk.current.at));
  }, []);

  const walkTo = useCallback(
    (goal) => {
      const w = walk.current;
      w.goal = goal;
      if (prefersStill()) {
        w.at = goal;
        paint();
        return;
      }
      if (w.frame) return;
      const step = () => {
        const left = w.goal - w.at;
        const arrived = Math.abs(left) < 0.002;
        w.at = arrived
          ? w.goal
          : w.at +
            Math.sign(left) * Math.min(Math.abs(left), Math.max(0.0022, Math.abs(left) * 0.07));
        reproRef.current.classList.toggle("walk", !arrived);
        paint();
        w.frame = arrived ? 0 : requestAnimationFrame(step);
      };
      w.frame = requestAnimationFrame(step);
    },
    [paint],
  );

  // Repro travels as the section scrolls in. Once someone picks a stop, they are in charge.
  useEffect(() => {
    const w = walk.current;
    const road = roadRef.current;
    const onScroll = () => {
      if (w.picked || !road.clientWidth || prefersStill()) return;
      const { top, bottom } = road.getBoundingClientRect();
      if (bottom <= 0) return;
      const progress = (window.innerHeight * 0.92 - top) / (window.innerHeight * 0.74);
      walkTo(clamp(progress) * milestoneStops[LAST]);
    };
    if (prefersStill()) w.at = w.goal = milestoneStops[LAST];
    const resize = new ResizeObserver(paint);
    resize.observe(road);
    window.addEventListener("scroll", onScroll, { passive: true });
    paint();
    onScroll();
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(w.frame);
      w.frame = 0;
    };
  }, [paint, walkTo]);

  const pick = (i) => {
    walk.current.picked = true;
    walkTo(milestoneStops[i]);
  };

  return (
    <section className="band journey" id="journey" data-section="journey">
      <div className="in">
        <div className="jh">
          <h2>How I got here</h2>
          <p className="lead">From intern to QA engineer, June 2024 to today.</p>
        </div>

        <div className="road" ref={roadRef}>
          <img
            src={roadArt}
            width="2600"
            height="1000"
            loading="lazy"
            alt="A winding 3D road passing four cartoon buildings: a Quaprix workshop, a larger Quaprix studio, MiM-Essay, and a tall iDreamCareer tower with a star on top"
          />
          {buildingBoxes.map(([left, top, right, bottom], i) => (
            <button
              key={left}
              type="button"
              className="spot"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: `${right - left}%`,
                height: `${bottom - top}%`,
              }}
              aria-label={`Go to ${jobs[i].company}, ${jobs[i].dates}`}
              onClick={() => pick(i)}
            />
          ))}
          <div className="van" ref={reproRef}>
            <img src={idleArt} alt="" width="700" height="860" />
          </div>
        </div>

        <ol className="jobs">
          {jobs.map((job, i) => (
            <li
              key={job.dates}
              className={`job${job.current ? " now" : ""}${i === active ? " on" : ""}`}
              style={{ "--c": job.color }}
              onClick={() => pick(i)}
            >
              <img className="pic2" src={job.art} alt="" width="800" height="640" loading="lazy" />
              <div>
                <time>{job.dates}</time>
                {job.current && <span className="here">Current</span>}
              </div>
              <h3>
                <button type="button" aria-current={i === active ? "step" : undefined}>
                  {job.company}
                </button>
              </h3>
              <p className="r">{job.role}</p>
              {job.location && <p className="l">{job.location}</p>}
              <ul>
                {job.work.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="win">
                <b>{job.highlight[0]}</b>
                {job.highlight[1]}
              </p>
              {i < jobs.length - 1 && <RoadSegment flip={i % 2 === 1} />}
            </li>
          ))}
        </ol>
        <Bug id="regress" style={{ right: 0, top: "-34px" }} />
      </div>
    </section>
  );
}
