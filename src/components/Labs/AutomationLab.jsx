import { useState } from "react";
import lensArt from "../../assets/art/lens.webp";
import waveArt from "../../assets/art/wave.webp";
import failArt from "../../assets/art/fail.webp";
import { pageChecks, testCode } from "../../data/labs";
import { pause } from "../../hooks/motion";
import { usePlayground } from "../../context/playground";
import Highlight from "../ui/Highlight";
import Tabs from "../ui/Tabs";

const passes = (check) => {
  try {
    return Boolean(check.run());
  } catch {
    return false;
  }
};

const POSES = {
  idle: [lensArt, "Repro inspecting the page through a magnifying glass"],
  running: [lensArt, "Repro inspecting the page through a magnifying glass"],
  pass: [waveArt, "Repro celebrating"],
  fail: [failArt, "Repro with crossed-out eyes"],
};

export default function AutomationLab() {
  const [tool, setTool] = useState("Playwright");
  const [status, setStatus] = useState("idle"); // idle, running, pass or fail
  const [results, setResults] = useState([]);
  const [width, setWidth] = useState(0);
  const { setMood } = usePlayground();

  const run = async () => {
    setStatus("running");
    setResults([]);
    setWidth(window.innerWidth);
    let allPassed = true;
    for (const check of pageChecks) {
      await pause(300);
      const ok = passes(check);
      allPassed = allPassed && ok;
      setResults((r) => [...r, { name: check.name, ok }]);
    }
    await pause(200);
    setStatus(allPassed ? "pass" : "fail");
    setMood(allPassed ? "pass" : "fail");
  };

  const done = status === "pass" || status === "fail";
  const [pose, poseAlt] = POSES[status];

  return (
    <section className="room auto" data-section="automation">
      <div className="in split">
        <div>
          <p className="kick">Labs</p>
          <h2>Automation lab</h2>
          <p className="lead">
            This page is the system under test. Press run, and six real checks execute on what
            you&apos;re looking at.
          </p>
          <button type="button" className="btn y" onClick={run} disabled={status === "running"}>
            {done ? "Run again" : "Run the tests"}
          </button>
          <img className="pic" src={pose} alt={poseAlt} width="1100" height="1200" />
        </div>
        <div>
          <div className="bar">
            <Tabs
              label="Test tool"
              options={Object.keys(testCode)}
              value={tool}
              onChange={setTool}
            />
            <code>{testCode[tool].file}</code>
          </div>
          <div className="ed">
            <pre tabIndex="0">
              <Highlight code={testCode[tool].code} />
            </pre>
            <div className="out" aria-live="polite">
              <span className="c f">
                {status === "idle"
                  ? "Waiting for you to press run."
                  : `Running ${pageChecks.length} checks at ${width}px wide`}
              </span>
              {results.map(({ name, ok }) => (
                <span key={name}>
                  <b className={ok ? "ok" : "no"}>{ok ? "PASS" : "FAIL"}</b> {name}
                </span>
              ))}
              {done && (
                <b className={`f ${status === "pass" ? "ok" : "no"}`}>
                  {results.filter((r) => r.ok).length} of {pageChecks.length} passed
                </b>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
