import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import Activity from "./sections/Activity";
import Projects from "./sections/Projects";
import { DesignDetail } from "./sections/DesignGallery";
import { designWork } from "./sections/designWork";
import About from "./sections/About";
import Experience from "./sections/Experience";

export default function App() {
  const match = window.location.pathname.match(/^\/work\/([^/]+)\/?$/);
  if (match) {
    const work = designWork.find((item) => item.slug === match[1]);
    return (
      <div className="page" id="home">
        <Navbar homePage={false} />
        <main>
          {work ? <DesignDetail work={work} /> : <section className="work-detail"><h1>Work not found<span className="accent">.</span></h1><a className="work-back" href="/#projects">Back to selected work</a></section>}
        </main>
        <Footer />
        <Analytics />
      </div>
    );
  }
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
