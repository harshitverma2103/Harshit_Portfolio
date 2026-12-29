import { useCallback, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { PlaygroundContext } from "./playground";
import { bugs } from "../data/bugs";

// State shared across sections: caught bugs, the toast, Repro's mood in the
// hero, and the contact message (which a bug report can fill in).
export default function PlaygroundProvider({ children }) {
  const [caught, setCaught] = useState([]);
  const [toast, setToast] = useState({ text: "", visible: false });
  const [message, setMessage] = useState("");
  const sceneRef = useRef(null);
  const toastTimer = useRef();

  const showToast = useCallback((text) => {
    setToast({ text, visible: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3800);
  }, []);

  const setMood = useCallback((name) => sceneRef.current?.mood(name), []);

  const catchBug = useCallback(
    (id) => {
      if (caught.includes(id)) return;
      const next = [...caught, id];
      const left = bugs.length - next.length;
      setCaught(next);
      setMood("pass");
      showToast(
        left
          ? `${bugs.find((b) => b.id === id).name} caught. ${left} still loose.`
          : "All five caught. This page is stable. Shall we talk?",
      );
    },
    [caught, setMood, showToast],
  );

  const value = useMemo(
    () => ({ caught, catchBug, toast, showToast, message, setMessage, sceneRef, setMood }),
    [caught, catchBug, toast, showToast, message, setMood],
  );

  return <PlaygroundContext.Provider value={value}>{children}</PlaygroundContext.Provider>;
}

PlaygroundProvider.propTypes = { children: PropTypes.node };
