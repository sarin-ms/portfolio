import Skills from "./Skills";

export default function About() {
  return (
    <section className="info" id="about">
      <h2>
        About me<span className="accent">.</span>
      </h2>
      <div>
        <p>
          I’m studying Computer Science (AI &amp; ML) at College of Engineering Chengannur,
          graduating in 2028. I also design posters for campus events. I’m looking for a 2027
          internship in backend development or applied AI.
        </p>
        <Skills />
      </div>
    </section>
  );
}
