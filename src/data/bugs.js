import nullArt from "../assets/art/bug-null.webp";
import flakyArt from "../assets/art/bug-flaky.webp";
import edgeArt from "../assets/art/bug-edge.webp";
import raceArt from "../assets/art/bug-race.webp";
import regressArt from "../assets/art/bug-regress.webp";

export const bugs = [
  {
    id: "null",
    name: "Null Nibbler",
    color: "#FF8A45",
    art: nullArt,
    habit: "Eats the value you were sure would be there.",
    trap: "Empty, missing and null inputs on every field.",
  },
  {
    id: "flaky",
    name: "Flaky Fly",
    color: "#B49BFF",
    art: flakyArt,
    habit: "Passes on your machine. Fails in CI.",
    trap: "Wait for conditions, never for seconds.",
  },
  {
    id: "edge",
    name: "Off-by-One Beetle",
    color: "#FFC93C",
    art: edgeArt,
    habit: "Lives at the end of every list.",
    trap: "Test the minimum, the maximum, and one step past both.",
  },
  {
    id: "race",
    name: "Race Roach",
    color: "#FF7D72",
    art: raceArt,
    habit: "Appears when two things happen at once.",
    trap: "Double-click, slow the network, submit twice.",
  },
  {
    id: "regress",
    name: "Regression Grub",
    color: "#8FA5FF",
    art: regressArt,
    habit: "You removed it last month. It remembers.",
    trap: "A regression test for every fix, on every push.",
  },
];
