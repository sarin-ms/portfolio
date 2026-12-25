const experience = [
  {
    name: "IEDC Bootcamp CEC",
    role: "Web Manager",
    dates: "Jan 2026 - Present",
    icon: "iedc",
    description: "I manage the IEDC Bootcamp CEC website and develop event-focused web experiences. My work includes the updated club website and the EXODIA 4.0 site, with a focus on responsive interfaces, clear event information and accessible registration journeys.",
  },
  {
    name: "GDG on Campus CEC",
    role: "Designer",
    dates: "Sep 2025 - Nov 2026",
    icon: "gdg",
    description: "I created visual communications for the campus developer community, including the Season of Code campaign and team appreciation artwork. I focused on strong typography, consistent visual identity and designs that made events easy to discover and understand.",
  },
  {
    name: "IEEE Student Branch CEC",
    role: "Web Team",
    dates: "May 2025 - Feb 2026",
    icon: "ieee",
    description: "As part of the web team, I maintained the student branch website and built dedicated event pages. I helped present technical activities and event information through responsive, easy-to-navigate web pages.",
  },
];

export default function Experience() {
  return (
    <section className="info experience" id="experience">
      <h2>Experience<span className="accent">.</span></h2>
      <div className="experience-list">
        {experience.map(({ name, role, dates, icon, description }) => (
          <details key={name}>
            <summary>
              <span className="experience-logo"><img src={`/icons/${icon}.webp`} alt="" width="56" height="56" loading="lazy" /></span>
              <span className="experience-label">
                {name}
                <small>{role} <span aria-hidden="true">·</span> {dates}</small>
              </span>
            </summary>
            <p>{description}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
