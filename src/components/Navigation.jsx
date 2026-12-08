import { useState } from "react";
import "./Navigation.css";

const links = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" }
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  function closeMenu() { setOpen(false); }
  return (
    <nav className="nav" aria-label="Main navigation">
      <a href="#top" className="nav-logo" onClick={closeMenu}><span>Z</span>Zabir Hussain</a>
      <div className={`nav-links ${open ? "open" : ""}`}>
        {links.map((link) => <a href={link.href} key={link.href} onClick={closeMenu}>{link.label}</a>)}
      </div>
      <a className="nav-action" href="mailto:zabirh41@gmail.com">Start a conversation</a>
      <button className="nav-menu" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu" aria-expanded={open}>
        {open ? "Close" : "Menu"}
      </button>
    </nav>
  );
}
