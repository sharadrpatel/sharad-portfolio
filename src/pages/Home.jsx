import Hero from "../sections/Hero.jsx";
import Now from "../sections/Now.jsx";
import Research from "../sections/Research.jsx";
import Projects from "../sections/Projects.jsx";
import Publications from "../sections/Publications.jsx";
import Experience from "../sections/Experience.jsx";
import About from "../sections/About.jsx";
import Contact from "../sections/Contact.jsx";
import Ticker from "../components/Ticker.jsx";
import HelixRule from "../components/HelixRule.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Now />
      <HelixRule />
      <Research />
      <Projects />
      <Ticker />
      <Publications />
      <Experience />
      <HelixRule />
      <About />
      <Contact />
    </>
  );
}
