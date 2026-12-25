import { useEffect, useRef, useState } from "react";
import { LuArrowLeft, LuArrowUpRight, LuChevronLeft, LuChevronRight, LuExpand, LuX } from "react-icons/lu";
import "./DesignGallery.css";

import { asset, screens, designWork, exodiaGroups } from "./designWork";

function DesignCard({ item, onOpen, className = "" }) {
  const [name, title, width, height, client] = item;
  return (
    <figure className={`design-card ${className}`}>
      <button type="button" className="design-image" onClick={() => onOpen(item)} aria-label={`View ${title} in full size`}>
        <img src={asset(name)} alt={title} width={width} height={height} loading="lazy" decoding="async" />
        <span className="design-expand" aria-hidden="true"><LuExpand /></span>
      </button>
      <figcaption>
        <strong>{title}</strong>
        {client && <span>{client}</span>}
      </figcaption>
    </figure>
  );
}

function SlaimsCarousel({ onOpen }) {
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    const measure = () => {
      const start = el.scrollLeft < 2;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      setEdges((old) => old.start === start && old.end === end ? old : { start, end });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, []);

  function step(direction) {
    const el = track.current;
    const first = el.firstElementChild;
    if (!first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direction * (first.getBoundingClientRect().width + gap) });
  }

  return (
    <div className="design-case">
      <div className="design-case-head">
        <div>
          <h3>Selected screens</h3>
          <p>Six mobile screens for asset tracking, inventory and service workflows.</p>
        </div>
        <div className="design-controls" role="group" aria-label="SLAIMS carousel controls">
          <button type="button" aria-label="Previous screen" disabled={edges.start} onClick={() => step(-1)}><LuChevronLeft /></button>
          <button type="button" aria-label="Next screen" disabled={edges.end} onClick={() => step(1)}><LuChevronRight /></button>
        </div>
      </div>
      <div className="design-track" ref={track} tabIndex={0} role="region" aria-label="SLAIMS screens, swipe or use arrow keys"
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            step(event.key === "ArrowRight" ? 1 : -1);
          }
        }}>
        {screens.map((item) => <DesignCard key={item[0]} item={item} onOpen={onOpen} />)}
      </div>
      <span className="design-hint">Swipe or use the arrows to explore · select a screen to enlarge.</span>
    </div>
  );
}

export function WorkArtwork({ slug, images }) {
  return (
    <div className={`art showcase-art showcase-${slug}`}>
      <div className="showcase-composition">
        {images.map((item) => <img key={item[0]} src={item[0].startsWith("/") ? item[0] : asset(item[0])} alt="" width={item[2]} height={item[3]} loading="lazy" decoding="async" />)}
      </div>
    </div>
  );
}

export default function DesignGallery({ category }) {
  const visible = designWork.filter((work) => work.category === category);
  const previews = (work) => work.slug === "slaims" ? work.images.slice(0, 3) : work.slug === "exodia-4-0" ? work.images.slice(0, 2) : work.images.slice(0, 3);
  return (
    <div className="work-preview-grid">
      {visible.map((work) => (
        <article className="work-preview-card" key={work.slug}>
          <a href={`/work/${work.slug}`} aria-label={`View ${work.title} case study`}><WorkArtwork slug={work.slug} images={previews(work)} /></a>
          <div className="work-preview-copy">
            <h3><a href={`/work/${work.slug}`}>{work.title}</a></h3>
            <p>{work.description}</p>
            <span>{work.category === "UI/UX" ? "UI/UX design" : "Graphic design"} · {work.images.length} {work.category === "UI/UX" ? "screens" : work.images.length === 1 ? "poster" : "posters"}</span>
            <a className="showcase-link" href={`/work/${work.slug}`}>View project <LuArrowUpRight aria-hidden="true" /></a>
          </div>
        </article>
      ))}
    </div>
  );
}

export function DesignDetail({ work }) {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  return (
    <section className="work-detail">
      <a className="work-back" href={`/?work=${work.category === "UI/UX" ? "ui" : "graphic"}#projects`}><LuArrowLeft aria-hidden="true" /> All work</a>
      <p className="detail-category">{work.category}</p>
      <h1>{work.title}<span className="accent">.</span></h1>
      <p className="detail-description">{work.description}</p>
      {work.link && <a className="detail-external" href={work.link} target="_blank" rel="noopener noreferrer">{work.linkText} <LuArrowUpRight aria-hidden="true" /></a>}
      <div className="detail-gallery">
        {work.slug === "slaims" ? <SlaimsCarousel onOpen={setSelected} /> : work.slug === "exodia-4-0" ? (
          <>
            <p className="detail-capture-note">Screenshots of the public website, captured 25 December 2026.</p>
            {exodiaGroups.map((group) => (
              <section className="exodia-detail-group" key={group.title}>
                <div className="design-case-head"><div><h3>{group.title}</h3><p>{group.description}</p></div></div>
                <div className={group.layout ?? `exodia-detail-grid ${group.images.length === 1 ? "exodia-single" : ""}`}>
                  {group.images.map((item, index) => <DesignCard key={item[0]} item={item} onOpen={setSelected} className={group.layout === "design-exodia" ? (index === 1 ? "design-mobile" : "design-desktop") : ""} />)}
                </div>
              </section>
            ))}
          </>
        ) : (
          <div className={`design-poster-grid ${work.images.length === 1 ? "single-poster" : ""}`}>
            {work.images.map((item) => <DesignCard key={item[0]} item={item} onOpen={setSelected} />)}
          </div>
        )}
      </div>
      <dialog ref={dialog} className="design-dialog" aria-label={selected?.[1] ?? "Design preview"} onClose={() => setSelected(null)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        {selected && (
          <div className="design-dialog-inner">
            <div className="design-dialog-toolbar">
              <strong>{selected[1]}</strong>
              <a href={asset(selected[0])} target="_blank" rel="noopener noreferrer">Original <LuArrowUpRight aria-hidden="true" /></a>
              <button type="button" autoFocus aria-label="Close image preview" onClick={() => dialog.current.close()}><LuX /></button>
            </div>
            <img src={asset(selected[0])} alt={selected[1]} width={selected[2]} height={selected[3]} />
          </div>
        )}
      </dialog>
    </section>
  );
}
