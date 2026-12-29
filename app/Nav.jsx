"use client";
import { useEffect, useState } from "react";

const links = [
  ["education", "Education"], ["research", "Research"], ["publications", "Publications"],
  ["projects", "Projects"], ["experience", "Experience"], ["awards", "Awards"],
  ["skills", "Skills"], ["contact", "Contact"],
];

export default function Nav({ name }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`nav${scrolled ? " solid" : ""}`}>
      <div className="navIn">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>{name}</a>
        <button className="menuBtn" aria-expanded={open} aria-controls="navlinks" onClick={() => setOpen(!open)}>
          <span className="bars" aria-hidden="true" />Menu
        </button>
        <nav id="navlinks" className={open ? "open" : ""}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "on" : ""} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
