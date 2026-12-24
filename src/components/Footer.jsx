import { LuArrowUp, LuArrowUpRight } from "react-icons/lu";

export default function Footer() {
  return (
    <footer id="contact">
      <h2>
        Get in touch<span className="accent">.</span>
      </h2>
      <a href="mailto:sarims777@gmail.com">
        sarims777@gmail.com <LuArrowUpRight aria-hidden />
      </a>
      <a href="https://www.linkedin.com/in/sarin-ms" target="_blank" rel="noopener">
        LinkedIn <LuArrowUpRight aria-hidden />
      </a>
      <a href="#home" aria-label="Back to top">
        <LuArrowUp />
      </a>
    </footer>
  );
}
