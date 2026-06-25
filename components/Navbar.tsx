"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { personalInfo } from "@/lib/data";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active section detection
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      ref={navRef}
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}
      id="navbar"
    >
      <div className={styles.container}>
        {/* Logo */}
        <button
          className={styles.logo}
          onClick={() => handleNavClick("#hero")}
          aria-label="Go to top"
        >
          <span className={styles.logoIcon}>{"<"}</span>
          <span className={styles.logoName}>{personalInfo.name.split(" ")[0]}</span>
          <span className={styles.logoIcon}>{"/>"}</span>
        </button>

        {/* Desktop Nav */}
        <ul className={styles.navLinks}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                className={`${styles.navLink} ${activeSection === link.href.replace("#", "") ? styles.active : ""}`}
                onClick={() => handleNavClick(link.href)}
              >
                {link.label}
                <span className={styles.navIndicator} />
              </button>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div className={styles.navRight}>
          <button
            className="btn-primary"
            onClick={() => handleNavClick("#contact")}
            style={{ padding: "0.6rem 1.4rem", fontSize: "0.875rem" }}
          >
            Hire Me ✦
          </button>
          <button
            className={`${styles.hamburger} ${menuOpen ? styles.open : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ""}`}>
        {navLinks.map((link) => (
          <button
            key={link.href}
            className={styles.mobileLink}
            onClick={() => handleNavClick(link.href)}
          >
            {link.label}
          </button>
        ))}
        <button
          className="btn-primary"
          onClick={() => handleNavClick("#contact")}
          style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}
        >
          Hire Me ✦
        </button>
      </div>
    </nav>
  );
}
