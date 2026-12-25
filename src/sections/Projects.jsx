import { useState } from "react";
import DesignGallery, { WorkArtwork } from "./DesignGallery";
import { designWork } from "./designWork";
import { LuArrowUpRight, LuCircleCheck, LuPlus, LuChevronLeft, LuChevronRight } from "react-icons/lu";

const archive = [
  {
    title: "RailRelay",
    category: "Apps",
    description: "Community railway bulletin for Southern Railway service changes, with train and journey-date search.",
    href: "https://github.com/sarin-ms/RailRelay",
  },
  {
    title: "EXODIA 4.0",
    category: "Web",
    description: "Developed the official website for EXODIA 4.0, a two-day technical fest co-organized by IEDC Bootcamp CEC, FOCES CEC and μLearn CHN.",
    href: "https://www.exodiacec.live",
  },
  {
    title: "SLAIMS",
    category: "Apps",
    description: "Laboratory asset and inventory management prototype with a React interface and Worker API.",
    href: "https://github.com/sarin-ms/slaims",
  },
  {
    title: "IEDC Website v2",
    category: "Web",
    description: "Next.js website for IEDC Bootcamp CEC.",
    href: "https://github.com/sarin-ms/iedc-v2",
  },
  {
    title: "Snailometer",
    category: "Apps",
    description: "Measuring snail speed from webcam footage with Flask and OpenCV.",
    href: "https://github.com/sarin-ms/Snailometer",
  },
  {
    title: "D'VINE 2.0",
    category: "Web",
    description: "Website for the UI/UX design hackathon.",
    href: "https://github.com/sarin-ms/dvine-2.0",
  },
  {
    title: "Odyssey",
    category: "Web",
    description: "Next.js event website for Odyssey.",
    href: "https://github.com/sarin-ms/odyssey",
  },
  {
    title: "Ashwa ’26",
    category: "Web",
    description: "A live sports leaderboard powered by Google Sheets.",
    href: "https://ashwa26.vercel.app",
    image: "ashwa",
  },
  {
    title: "Shortly",
    category: "Web",
    description: "Custom short links and click tracking with React and Supabase.",
    href: "https://github.com/sarin-ms/shortly",
  },
  {
    title: "Portfolio",
    category: "Web",
    description: "The React source for this site.",
    href: "https://github.com/sarin-ms/portfolio",
  },
  {
    title: "Kanban Board",
    category: "Apps",
    description: "React and Vite kanban board project.",
    href: "https://github.com/sarin-ms/kanban-board",
  },
  {
    title: "Speedtest",
    category: "Apps",
    description: "React and Vite speed test project.",
    href: "https://github.com/sarin-ms/speedtest",
  },
  {
    title: "To-do List",
    category: "Apps",
    description: "A simple task list built with React and Tailwind CSS.",
    href: "https://github.com/sarin-ms/todo-list",
  },
];

const featuredPages = [
  [
    { title: "RailRelay", slug: "railrelay", href: "https://rail-relay-tau.vercel.app/", source: "https://github.com/sarin-ms/RailRelay", description: "A community railway bulletin for Southern Railway updates, with train and journey-date search.", stack: "Web app · Railway updates", images: [["railrelay-live", "RailRelay website", 1440, 1000]] },
    { title: "EXODIA 4.0", slug: "exodia-4-0", href: "/work/exodia-4-0", description: "The official website for a two-day technical learning gala, with an interactive track showcase and ticket lookup.", stack: "Web development · UI/UX", images: designWork.find((item) => item.slug === "exodia-4-0").images.slice(0, 2) },
  ],
  [
    { title: "SLAIMS", slug: "slaims", href: "/work/slaims", description: "Laboratory asset and inventory management prototype, with a React interface and Worker API.", stack: "React · Inventory management", images: designWork.find((item) => item.slug === "slaims").images.slice(0, 3) },
    { title: "IEDC Website v2", slug: "iedc", href: "https://www.iedcbootcampcec.in/", source: "https://github.com/sarin-ms/iedc-v2", description: "The updated website for IEDC Bootcamp CEC, presenting the club, initiatives and events.", stack: "Next.js · Campus community", images: [["iedc-live", "IEDC Bootcamp website", 1440, 1000]] },
  ],
];

function FeaturedProject({ project }) {
  const external = project.href.startsWith("https:");
  return (
    <article>
      <a href={project.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} aria-label={`View ${project.title}`}>
        <WorkArtwork slug={project.slug} images={project.images} />
      </a>
      <div className="project-copy">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="stack">{project.stack}</div>
        <details>
          <summary>Explore project</summary>
          <a href={project.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{external ? "Visit live site" : "View case study"} <LuArrowUpRight aria-hidden /></a>
          {project.source && <a href={project.source} target="_blank" rel="noopener noreferrer">Source <LuArrowUpRight aria-hidden /></a>}
        </details>
      </div>
    </article>
  );
}

function ProjectArchive() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const filtered = archive.filter((item) => filter === "All" || item.category === filter);
  const pageCount = Math.ceil(filtered.length / 5);
  const visible = filtered.slice((page - 1) * 5, page * 5);
  return (
    <div className="archive">
      <div className="filters" role="group" aria-label="Filter additional projects">
        {["All", "Web", "Apps"].map((name) => (
          <button key={name} aria-pressed={filter === name} onClick={() => { setFilter(name); setPage(1); }}>
            {name}
          </button>
        ))}
      </div>
      {visible.map(({ title, href, image, description }) => (
        <a key={title} href={title === "SLAIMS" ? "/work/slaims" : title === "EXODIA 4.0" ? "/work/exodia-4-0" : href ?? `/projects/${image}.webp`} target={title === "SLAIMS" || title === "EXODIA 4.0" ? undefined : "_blank"} rel="noopener">
          <strong>{title}</strong>
          <span>{description}</span>
          {image && <img src={`/projects/${image}.webp`} loading="lazy" alt="" />}
          <LuArrowUpRight aria-hidden />
        </a>
      ))}
      {pageCount > 1 && (
        <nav className="work-pagination" aria-label="Project archive pages">
          <button type="button" aria-label="Previous project page" disabled={page === 1} onClick={() => setPage(page - 1)}><LuChevronLeft /></button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) =>
            <button type="button" key={number} aria-label={`Project page ${number}`} aria-current={page === number ? "page" : undefined} onClick={() => setPage(number)}>{number}</button>
          )}
          <button type="button" aria-label="Next project page" disabled={page === pageCount} onClick={() => setPage(page + 1)}><LuChevronRight /></button>
          <span aria-live="polite">Page {page} of {pageCount}</span>
        </nav>
      )}
    </div>
  );
}

export default function Projects() {
  const [expanded, setExpanded] = useState(false);
  const [featuredPage, setFeaturedPage] = useState(1);
  const [category, setCategory] = useState(() => {
    const work = new URLSearchParams(window.location.search).get("work");
    return work === "ui" ? "UI/UX" : work === "graphic" ? "Graphic design" : "Development";
  });

  return (
    <section id="projects" className="work">
      <div className="section-top">
        <h2>
          Selected work<span className="accent">.</span>
        </h2>
        {category === "Development" && <button
          className="more"
          aria-expanded={expanded}
          aria-controls="project-archive"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "All projects"} <LuPlus aria-hidden />
        </button>}
      </div>
      <div className="work-category-tabs" role="group" aria-label="Browse selected work">
        {["Development", "UI/UX", "Graphic design"].map((name) => (
          <button type="button" key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>
        ))}
      </div>
      {category === "Development" ? <>
      {featuredPage === 1 ? <div className="pair">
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
      </div> : <div className="pair featured-added">{featuredPages[featuredPage - 2].map((project) => <FeaturedProject key={project.slug} project={project} />)}</div>}
      <nav className="work-pagination featured-pagination" aria-label="Featured project pages">
        <button type="button" aria-label="Previous featured page" disabled={featuredPage === 1} onClick={() => setFeaturedPage(featuredPage - 1)}><LuChevronLeft /></button>
        {[1, 2, 3].map((n) => <button key={n} type="button" aria-label={`Featured page ${n}`} aria-current={featuredPage === n ? "page" : undefined} onClick={() => setFeaturedPage(n)}>{n}</button>)}
        <button type="button" aria-label="Next featured page" disabled={featuredPage === 3} onClick={() => setFeaturedPage(featuredPage + 1)}><LuChevronRight /></button>
        <span aria-live="polite">Featured work {featuredPage} of 3</span>
      </nav>
      <div id="project-archive" hidden={!expanded}>
        {expanded && <ProjectArchive />}
      </div>
      </> : <DesignGallery category={category} />}
    </section>
  );
}
