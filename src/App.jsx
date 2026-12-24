import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import Activity from "./sections/Activity";
import Projects from "./sections/Projects";
import About from "./sections/About";
import Experience from "./sections/Experience";

export default function App() {
  return (
    <div className="page" id="home">
      <Navbar />
      <main>
        <Hero />
        <Activity />
        <Projects />
        <About />
        <Experience />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}
