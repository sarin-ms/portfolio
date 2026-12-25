import { useRef, useState } from "react";
import { LuArrowUpRight, LuMenu, LuX } from "react-icons/lu";

export default function Navbar({ homePage = true }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  function closeOnEscape(event) {
    if (open && event.key === "Escape") {
      setOpen(false);
      toggle.current.focus();
    }
  }

  return (
    <header
      className="masthead"
      onKeyDown={closeOnEscape}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onClick={(event) => {
        if (event.target.closest("a")) setOpen(false);
      }}
    >
      <a className="brand" href={homePage ? "#home" : "/#home"} aria-label="Sarin M S, home">
        <img src="/icons/mark.svg" width="34" height="32" alt="" />
        <span>
          sarin<span className="accent">.</span>ms
        </span>
      </a>
      <button
        className="menu-toggle"
        ref={toggle}
        aria-controls="navigation"
        aria-expanded={open}
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen(!open)}
      >
        {open ? <LuX /> : <LuMenu />}
      </button>
      <nav id="navigation" aria-label="Portfolio">
        <a href={homePage ? "#projects" : "/#projects"}>Work</a>
        <a href={homePage ? "#about" : "/#about"}>About</a>
        <a href={homePage ? "#experience" : "/#experience"}>Experience</a>
      </nav>
      <a className="contact-link" href="#contact">
        Get in touch <LuArrowUpRight aria-hidden />
      </a>
    </header>
  );
}
