import { useState } from "react";
import { FDROID_URL, REPO_URL } from "../content/site";
import Icon from "./Icon";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#screenshots", label: "Screenshots" },
  { href: "#download", label: "Download" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a className="navbar__brand" href="#top" aria-label="Todosian home">
          <img src="/logo.webp" alt="" width={42} height={42} />
          <span>Todosian</span>
        </a>

        <nav className="navbar__links" aria-label="Main">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a
            className="icon-button"
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Todosian source code on GitHub"
          >
            <Icon name="code" />
          </a>
        </nav>

        <button
          type="button"
          className="icon-button navbar__menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`navbar__drawer${open ? " is-open" : ""}`}
        aria-label="Mobile"
      >
        <div className="container">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a
            href={FDROID_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            <Icon name="download" />
            Download on F-Droid
          </a>
        </div>
      </nav>
    </header>
  );
}
