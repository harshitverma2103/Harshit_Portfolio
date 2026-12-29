import PropTypes from "prop-types";

const TOKENS =
  /(\/\/.*|'[^']*'|"[^"]*"|\b(?:test|async|await|const|for|of|public|void|new|expect|SELECT|FROM|WHERE|ORDER BY|IN|find|sort)\b)/;

const kind = (token) => (token.startsWith("//") ? "c" : /^['"]/.test(token) ? "s" : "k");

// A small code highlighter: comments, strings and a few keywords.
export default function Highlight({ code }) {
  return code.split(TOKENS).map((part, i) =>
    i % 2 ? (
      <span key={i} className={kind(part)}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

Highlight.propTypes = { code: PropTypes.string.isRequired };
