import { useEffect, useRef, useState } from "react";
import { apiRequests } from "../../data/labs";
import { pause } from "../../hooks/motion";
import Bug from "../Bug";
import Highlight from "../ui/Highlight";

const label = (r) => `${r.method} ${r.path}`;

export default function ApiStation() {
  const [request, setRequest] = useState(apiRequests[0]);
  const [response, setResponse] = useState(apiRequests[0]);
  const [sending, setSending] = useState(false);
  const latest = useRef(0);

  // Only the newest request may answer, however fast someone clicks.
  const send = async (next) => {
    const id = ++latest.current;
    setRequest(next);
    setSending(true);
    await pause(260);
    if (id !== latest.current) return;
    setResponse(next);
    setSending(false);
  };

  useEffect(() => () => void (latest.current = -1), []);

  return (
    <section className="room apir" data-section="automation">
      <div className="in split">
        <div>
          <p className="kick">Labs</p>
          <h2>API testing station</h2>
          <p className="lead">
            Send a request and read the assertions. A good API test checks the failures too.
          </p>
          <p>Responses are simulated in your browser. The assertions run on them for real.</p>
        </div>
        <div className="console">
          <div className="reqs">
            {apiRequests.map((r) => (
              <button
                key={label(r)}
                type="button"
                aria-pressed={r === request}
                onClick={() => send(r)}
              >
                {label(r)}
              </button>
            ))}
          </div>
          <div className="url">
            <code>
              {request.method} https://api.harshit.test{request.path}
            </code>
            <button type="button" className="btn" onClick={() => send(request)}>
              Send
            </button>
          </div>
          <div className="ed">
            <pre tabIndex="0">
              <Highlight code={JSON.stringify(response.body, null, 2)} />
            </pre>
          </div>
          <div className="stat" aria-live="polite">
            {sending ? (
              "Sending"
            ) : (
              <>
                <span>Status {response.status}</span>
                {response.asserts.map(([name, check]) => {
                  const ok = check(response);
                  return (
                    <span key={name} className={ok ? "pass" : "fail"}>
                      {ok ? "Pass" : "Fail"}: {name}
                    </span>
                  );
                })}
              </>
            )}
          </div>
        </div>
        <Bug id="race" />
      </div>
    </section>
  );
}
