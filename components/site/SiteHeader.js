"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteNav } from "../../content/site-content.js";

const sections = {
  quiz: "assessments",
  "financial-foundation": "assessments",
  guide: "resources",
  "financial-snapshot": "resources",
  "legacy-snapshot": "resources",
  "wealth-journey": "bloom",
  experiences: "bloom",
};

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const menuButton = useRef(null);
  useEffect(() => {
    function updateSection() {
      const key = location.hash.slice(1).split("/")[0];
      setSection(sections[key] || key);
      setOpen(false);
    }
    updateSection();
    window.addEventListener("hashchange", updateSection);
    return () => window.removeEventListener("hashchange", updateSection);
  }, [pathname]);

  const active = pathname === "/" ? "/#" + section : pathname;
  return (
    <>
      <header
        className="bloom-header"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            menuButton.current.focus();
          }
        }}
      >
        <div className="header">
          <a className="brand" href="/#home" onClick={() => setOpen(false)}>
            <span className="seed" aria-hidden="true" />1 Small Seed
          </a>
          <button
            className="menu-toggle"
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="site-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav
            className="nav"
            id="site-navigation"
            aria-label="Main navigation"
            data-open={open}
          >
            {siteNav.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className={active === href ? "active" : undefined}
                aria-current={active === href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              className="mobile-planner"
              href="/#financial-snapshot"
              onClick={() => setOpen(false)}
            >
              Open planner
            </a>
          </nav>
          <a className="btn" href="/#financial-snapshot">
            Open planner
          </a>
        </div>
      </header>
    </>
  );
}
