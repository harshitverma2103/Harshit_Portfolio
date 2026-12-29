import { Analytics } from "@vercel/analytics/react";
import PlaygroundProvider from "./context/PlaygroundProvider";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Toolbox from "./components/Toolbox";
import Labs from "./components/Labs";
import Projects from "./components/Projects";
import BugLog from "./components/BugLog";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BugReport from "./components/BugReport";
import Toast from "./components/Toast";

export default function App() {
  return (
    <PlaygroundProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Toolbox />
        <Labs />
        <Projects />
        <BugLog />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <BugReport />
      <Toast />
      <Analytics />
    </PlaygroundProvider>
  );
}
