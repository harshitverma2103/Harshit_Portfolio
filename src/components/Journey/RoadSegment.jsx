import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import idleArt from "../../assets/art/idle.webp";
import { prefersStill } from "../../hooks/motion";

// The stretch of road between two cards on small screens. Repro walks it as you scroll.
export default function RoadSegment({ flip }) {
  const boxRef = useRef(null);
  const pathRef = useRef(null);
  const reproRef = useRef(null);
  const d = flip ? "M210 -4C210 60 90 52 90 116" : "M90 -4C90 60 210 52 210 116";

  useEffect(() => {
    const place = () => {
      const { top, bottom, width } = boxRef.current.getBoundingClientRect();
      if (!width || bottom < -80 || top > window.innerHeight + 80) return;
      const progress = prefersStill()
        ? 0.5
        : Math.max(0, Math.min(1, (window.innerHeight * 0.8 - top) / (window.innerHeight * 0.5)));
      const path = pathRef.current;
      const { x, y } = path.getPointAtLength(path.getTotalLength() * (0.44 + 0.48 * progress));
      reproRef.current.style.transform = `translate(${(x * width) / 300}px, ${y}px)`;
    };
    const resize = new ResizeObserver(place);
    resize.observe(boxRef.current);
    window.addEventListener("scroll", place, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", place);
    };
  }, []);

  return (
    <div className="seg" ref={boxRef} aria-hidden="true">
      <svg viewBox="0 0 300 112" preserveAspectRatio="none">
        <g fill="none">
          <path d={d} stroke="#fff" strokeWidth="42" />
          <path d={d} stroke="#3A3752" strokeWidth="34" ref={pathRef} />
          <path d={d} stroke="#FFC93C" strokeWidth="3" strokeDasharray="11 10" />
        </g>
      </svg>
      <img src={idleArt} alt="" width="700" height="860" ref={reproRef} />
    </div>
  );
}

RoadSegment.propTypes = { flip: PropTypes.bool.isRequired };
