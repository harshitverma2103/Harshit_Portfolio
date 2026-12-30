import { useRef } from "react";
import bugArt from "../../assets/art/bug-null.webp";
import { usePlayground } from "../../context/playground";
import "./styles.css";

const SEVERITIES = [
  "Cosmetic: mildly annoying",
  "Major: we should talk this week",
  "Blocker: we need this QA engineer now",
];

// Turns a playful bug report into the contact form's message.
export default function BugReport() {
  const dialogRef = useRef(null);
  const { setMessage, showToast } = usePlayground();

  const file = (e) => {
    e.preventDefault();
    const report = new FormData(e.currentTarget);
    setMessage(
      [
        `Bug report: ${report.get("title")}`,
        `Severity: ${report.get("severity")}`,
        `Expected: ${report.get("expected") || "not given"}`,
      ].join("\n"),
    );
    e.currentTarget.reset();
    dialogRef.current.close();
    document.getElementById("contact").scrollIntoView();
    showToast("Report filled into the message form. Add your name and send it.");
  };

  return (
    <>
      <button
        type="button"
        className="btn fab"
        aria-label="Report a bug"
        onClick={() => dialogRef.current.showModal()}
      >
        <span>Report a bug</span>
        <img src={bugArt} alt="" width="700" height="600" />
      </button>
      <dialog className="report" ref={dialogRef} aria-labelledby="report-title">
        <h3 id="report-title">File a bug report</h3>
        <p>Found something? Good instincts.</p>
        <form onSubmit={file}>
          <label htmlFor="report-bug">
            What went wrong?
            <input
              id="report-bug"
              name="title"
              required
              placeholder="Harshit is not on our team yet"
            />
          </label>
          <label htmlFor="report-severity">
            Severity
            <select id="report-severity" name="severity">
              {SEVERITIES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label htmlFor="report-expected">
            Expected result
            <input id="report-expected" name="expected" placeholder="Harshit is on our team" />
          </label>
          <div className="row">
            <button type="submit" className="btn">
              File it
            </button>
            <button type="button" className="btn alt" onClick={() => dialogRef.current.close()}>
              Cancel
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
