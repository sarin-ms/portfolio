import { useState } from "react";
import { LuArrowUpRight, LuCircleCheck, LuPlus } from "react-icons/lu";

const archive = [
  {
    title: "Shortly",
    category: "Web",
    description: "Custom short links and click tracking with React and Supabase.",
    href: "https://github.com/sarin-ms/shortly",
  },
  {
    title: "Snailometer",
    category: "Apps",
    description: "Measuring snail speed from webcam footage with Flask and OpenCV.",
    href: "https://github.com/sarin-ms/Snailometer",
  },
  {
    title: "Ashwa ’26",
    category: "Web",
    description: "A live sports leaderboard powered by Google Sheets.",
    href: "https://ashwa26.vercel.app",
    image: "ashwa",
  },
  {
    title: "Portfolio",
    category: "Web",
    description: "The React source for this site.",
    href: "https://github.com/sarin-ms/portfolio",
  },
  {
    title: "GDG team reveal",
    category: "Design",
    description: "Cover artwork for GDG on Campus CEC.",
    image: "cover",
  },
  {
    title: "Meet the team",
    category: "Design",
    description: "A member spotlight for the GDG team reveal.",
    image: "reveal_sarin",
  },
  {
    title: "Cloud Study Jam",
    category: "Design",
    description: "Event poster for a campus workshop.",
    image: "reveal",
  },
];

function ProjectArchive() {
  const [filter, setFilter] = useState("All");
  const visible = archive.filter((item) => filter === "All" || item.category === filter);
  return (
    <div className="archive">
      <div className="filters" role="group" aria-label="Filter additional projects">
        {["All", "Web", "Apps", "Design"].map((name) => (
          <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
            {name}
          </button>
        ))}
      </div>
      {visible.map(({ title, href, image, description }) => (
        <a key={title} href={href ?? `/projects/${image}.webp`} target="_blank" rel="noopener">
          <strong>{title}</strong>
          <span>{description}</span>
          {image && <img src={`/projects/${image}.webp`} loading="lazy" alt="" />}
          <LuArrowUpRight aria-hidden />
        </a>
      ))}
    </div>
  );
}

export default function Projects() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="projects" className="work">
      <div className="section-top">
        <h2>
          Selected work<span className="accent">.</span>
        </h2>
        <button
          className="more"
          aria-expanded={expanded}
          aria-controls="project-archive"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "All projects"} <LuPlus aria-hidden />
        </button>
      </div>
      <div className="pair">
        <article>
          <a
            href="https://content-mod.sarinms.dev/"
            target="_blank"
            rel="noopener"
            aria-label="Try the Content Mod demo"
            className="art mod"
          >
            <div className="terminal" aria-hidden="true">
              <div className="topbar">
                <b />
                <b />
                <b />
                <span>content-mod</span>
              </div>
              <div className="code">
                <div>
                  <em>POST</em> /predict
                </div>
                <p>“Thanks for fixing the link!”</p>
                <div className="output">
                  <LuCircleCheck /> clean <span>100% confidence</span>
                </div>
              </div>
            </div>
          </a>
          <div className="project-copy">
            <h3>Content Mod</h3>
            <p>
              A comment moderation API. My fine-tuned DistilBERT model scored about 87% F1 on
              held-out comments.
            </p>
            <div className="stack">FastAPI · PyTorch · React</div>
            <details>
              <summary>How it works</summary>
              <p>
                I trained the classifier on Jigsaw comments. The API validates the input and returns
                a label, confidence and processing time. Tests run on each pull request.
              </p>
              <a href="https://content-mod.sarinms.dev/" target="_blank" rel="noopener">
                Try the demo ↗
              </a>
              <a href="https://github.com/sarin-ms/content-mod" target="_blank" rel="noopener">
                Code ↗
              </a>
            </details>
          </div>
        </article>
        <article>
          <a
            href="https://github.com/sarin-ms/mizhiapp"
            target="_blank"
            rel="noopener"
            aria-label="View Mizhi on GitHub"
            className="art mizhi"
          >
            <div className="phone">
              <img src="/projects/mizhi.webp" alt="Mizhi mobile app" width="722" height="1600" />
            </div>
          </a>
          <div className="project-copy">
            <h3>Mizhi</h3>
            <p>
              Our hackathon team built an app that identifies objects using the phone’s camera and
              gives audio and haptic feedback.
            </p>
            <div className="stack">Flutter · Dart · YOLOv8</div>
            <details>
              <summary>How it works</summary>
              <p>
                The phone runs object detection locally. It speaks the names of detected objects and
                gives haptic feedback, so the user can get information without looking at the
                screen.
              </p>
              <a href="https://github.com/sarin-ms/mizhiapp" target="_blank" rel="noopener">
                Code ↗
              </a>
            </details>
          </div>
        </article>
      </div>
      <div id="project-archive" hidden={!expanded}>
        {expanded && <ProjectArchive />}
      </div>
    </section>
  );
}
