import { Fragment, useEffect, useRef, useState } from "react";
import heroArt from "../../assets/art/hero.webp";
import { profile } from "../../data/profile";
import { usePlayground } from "../../context/playground";
import { prefersStill } from "../../hooks/motion";
import Bug from "../Bug";
import "./styles.css";

const MOODS = ["curious", "pass", "focus", "fail"];

export default function Hero() {
  const stageRef = useRef(null);
  const pokes = useRef(0);
  const [live, setLive] = useState(false);
  const { sceneRef, setMood } = usePlayground();

  // The picture shows first. Desktop visitors then get the live 3D lab; phones,
  // reduced motion and browsers without WebGL keep the picture.
  useEffect(() => {
    if (prefersStill() || window.innerWidth <= 900) return;
    let cancelled = false;
    import("./scene")
      .then(({ startScene }) => {
        if (!cancelled) sceneRef.current = startScene(stageRef.current, () => setLive(true));
      })
      .catch(() => {}); // the picture is already there
    return () => {
      cancelled = true;
      sceneRef.current?.stop();
      sceneRef.current = null;
      setLive(false);
    };
  }, [sceneRef]);

  const poke = (e) => {
    if (e.target.closest(".bug")) return;
    setMood(MOODS[pokes.current++ % MOODS.length]);
  };

  return (
    <section className="hero" id="home" data-section="home">
      <h1>{profile.headline}</h1>
      <div className={`stage${live ? " on" : ""}`} ref={stageRef} onClick={poke}>
        <img
          src={heroArt}
          width="2000"
          height="1110"
          alt="Repro, a 3D cartoon lab engineer in a helmet and white coat, holding a magnifying glass in front of a desk with four monitors"
        />
        <Bug id="flaky" style={{ right: "-3%", top: "12%" }} />
      </div>
      <div className="side">
        {profile.availability && (
          <span className="avail">
            <i />
            {profile.availability}
          </span>
        )}
        <p className="sub">{profile.tagline}</p>
        <div className="cta">
          <a className="btn" href="#projects">
            Explore My Work
          </a>
          <a className="btn alt" href="#contact">
            Let&apos;s Connect
          </a>
        </div>
      </div>
      <div className="side r">
        <p className="note">That&apos;s Repro. Poke him, he&apos;s used to it.</p>
        <p className="role">
          {profile.roles.map((role, i) => (
            <Fragment key={role}>
              {i > 0 && (
                <>
                  {" "}
                  <span>|</span>
                  <br />{" "}
                </>
              )}
              {role}
            </Fragment>
          ))}
        </p>
        <a className="resume" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
          View my resume
        </a>
      </div>
    </section>
  );
}
