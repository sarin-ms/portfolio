import { LuArrowDown, LuFileText, LuMapPin } from "react-icons/lu";

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="intro">
        <h1>
          Sarin M S<span className="accent">.</span>
        </h1>
        <p className="role">Backend &amp; Applied AI Developer</p>
        <p className="bio">
          I’m a CS student building Python APIs and React apps. Lately, I’ve been working on text
          classification and computer vision.
        </p>
        <div className="actions">
          <a className="action primary" href="#projects">
            View work <LuArrowDown aria-hidden />
          </a>
          <a className="action resume" href="/assets/Sarin_MS_Backend_Resume.pdf" target="_blank" rel="noopener">
            <LuFileText aria-hidden /> Resume
          </a>
        </div>
      </div>
      <div className="portrait">
        <div className="grid-lines" />
        <div className="sun" />
        <img src="/profile.webp" width="1280" height="1280" alt="Sarin M S" fetchPriority="high" />
        <div className="grain" />
        <span className="cross top-left" />
        <span className="cross top-right" />
        <span className="cross bottom-left" />
        <div className="location">
          <LuMapPin aria-hidden /> Kerala, India
        </div>
      </div>
    </section>
  );
}
