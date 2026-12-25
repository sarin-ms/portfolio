import Skills from "./Skills";

export default function About() {
  return (
    <section className="info" id="about">
      <h2>
        About me<span className="accent">.</span>
      </h2>
      <div>
        <p>
          I'm a Computer Science (AI &amp; ML) student at the College of Engineering Chengannur,
          graduating in 2028. I enjoy building practical software, from Python APIs and applied AI
          tools to responsive web applications. My work includes a comment moderation API, railway
          update tools and campus event websites. Alongside development, I explore UI/UX and
          graphic design through my campus community work. I care about making technology useful,
          reliable and intuitive to use.
        </p>
        <Skills />
      </div>
    </section>
  );
}
