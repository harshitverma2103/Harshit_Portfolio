import { useState } from "react";
import { queries } from "../../data/labs";
import Highlight from "../ui/Highlight";
import Tabs from "../ui/Tabs";

export default function DatabaseLab() {
  const [dialect, setDialect] = useState("SQL");
  const [query, setQuery] = useState(queries[0]);

  return (
    <section className="room dbr" data-section="automation">
      <div className="in split">
        <div>
          <p className="kick">Labs</p>
          <h2>Database lab</h2>
          <p className="lead">
            The UI says it saved. The database knows. Ask my skills table a question.
          </p>
          <p>
            The rows are filtered from a list in the page; no database runs behind this page.
          </p>
          <div className="q">
            {queries.map((q) => (
              <button
                key={q.question}
                type="button"
                aria-pressed={q === query}
                onClick={() => setQuery(q)}
              >
                {q.question}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="bar">
            <Tabs
              label="Database"
              options={["SQL", "MongoDB"]}
              value={dialect}
              onChange={setDialect}
            />
          </div>
          <div className="ed">
            <pre tabIndex="0">
              <Highlight code={query[dialect]} />
            </pre>
          </div>
          <div className="res">
            <table>
              <thead className="sr-only">
                <tr>
                  <th>Name</th>
                  <th>Area</th>
                </tr>
              </thead>
              <tbody>
                {query.rows.map((row) => (
                  <tr key={row.name}>
                    <td>
                      <b>{row.name}</b>
                    </td>
                    <td>{row.area}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
