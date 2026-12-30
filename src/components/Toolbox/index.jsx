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
    <section className="band toolbox" id="toolbox" data-section="toolbox">
      <div className="in">
        <div className="tool-top">
          <div>
            <p className="kick">Skills</p>
            <h2>My testing toolbox</h2>
            <p className="note">Press a key to see what each tool is for.</p>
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
            style={keyStyle({ background: "#FFFAF0" })}
            onClick={surprise}
          >
            <span>Surprise me</span>
          </button>
        </div>
        <Bug id="edge" style={{ right: "5%", top: "-56px" }} />
      </div>
    </section>
  );
}
