import { LuArrowUp, LuArrowUpRight, LuMail } from "react-icons/lu";

export default function Footer() {
  return (
    <footer id="contact">
      <h2>
        Get in touch<span className="accent">.</span>
      </h2>
      <a className="action resume footer-email" href="mailto:sarims777@gmail.com" aria-label="Email me at sarims777@gmail.com">
        <LuMail aria-hidden /> Email me
      </a>
      <a href="https://www.linkedin.com/in/sarin-ms" target="_blank" rel="noopener">
        LinkedIn <LuArrowUpRight aria-hidden />
      </a>
      <a href="https://www.instagram.com/sarinn.ms/" target="_blank" rel="noopener noreferrer">
        Instagram <LuArrowUpRight aria-hidden />
      </a>
      <a href="#home" aria-label="Back to top">
        <LuArrowUp />
      </a>
    </footer>
  );
}
