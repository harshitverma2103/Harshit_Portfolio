import { useState } from "react";
import { areaColors, skills } from "../../data/skills";
import Bug from "../Bug";
import "./styles.css";

const keyStyle = ({ background, color }) => ({ "--k": background, color });

export default function Toolbox() {
  const [current, setCurrent] = useState(skills[1]);

  const surprise = () => {
    const others = skills.filter((s) => s !== current);
    setCurrent(others[Math.floor(Math.random() * others.length)]);
  };

  return (
    <section className="band" id="toolbox" data-section="toolbox">
      <div className="in">
        <div className="tool-top">
          <div>
            <h2>My testing toolbox</h2>
            <p className="lead">Press a key to see what each tool is for.</p>
          </div>
          <div className="lcd" aria-live="polite">
            <small>{current.area}</small>
            <h3>{current.name}</h3>
            <p>{current.about}</p>
          </div>
        </div>
        <div className="kb">
          {skills.map((skill, i) => (
            <button
              key={skill.name}
              type="button"
              className={`key${i === skills.length - 1 ? " sp" : ""}`}
              style={keyStyle(areaColors[skill.area])}
              aria-pressed={skill === current}
              onClick={() => setCurrent(skill)}
            >
              <span>
                <b>{skill.key}</b>
                {skill.name}
              </span>
            </button>
          ))}
          <button
            type="button"
            className="key sp w"
            style={keyStyle(areaColors.Languages)}
            onClick={surprise}
          >
            <span>Surprise me</span>
          </button>
        </div>
        <Bug id="edge" style={{ right: "34%", top: "-56px" }} />
      </div>
    </section>
  );
}
