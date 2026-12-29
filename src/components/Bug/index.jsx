import PropTypes from "prop-types";
import { bugs } from "../../data/bugs";
import { usePlayground } from "../../context/playground";
import "./styles.css";

// A bug loose on the page. Clicking it catches it.
export default function Bug({ id, style }) {
  const { caught, catchBug } = usePlayground();
  const { name, art } = bugs.find((b) => b.id === id);
  const got = caught.includes(id);

  return (
    <button
      type="button"
      className={`bug${got ? " got" : ""}`}
      data-b={id}
      style={style}
      aria-label={`Catch the ${name}`}
      tabIndex={got ? -1 : undefined}
      onClick={() => catchBug(id)}
    >
      <img src={art} alt="" width="700" height="600" />
    </button>
  );
}

Bug.propTypes = { id: PropTypes.string.isRequired, style: PropTypes.object };
