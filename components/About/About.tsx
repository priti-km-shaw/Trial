"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { personalInfo } from "@/lib/data";
import styles from "./About.module.css";

const FloatingSphere = dynamic(() => import("./FloatingSphere"), { ssr: false });

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function AnimatedStat({ value, label }: { value: string; label: string }) {
  return (
    <div className={styles.stat}>
      <span className={`${styles.statValue} gradient-text`}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

export default function About() {
  const { ref, inView } = useInView();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section id="about" className={`section ${styles.about}`}>
      {/* Decorative orb */}
      <div className={`glow-orb ${styles.orb}`} />

      <div className="container">
        <div ref={ref} className={`${styles.grid} ${inView ? styles.visible : ""}`}>

          {/* Left: 3D Sphere */}
          <div className={styles.sphereWrapper}>
            <div className={styles.sphereContainer}>
              {mounted && <FloatingSphere />}
            </div>
            <div className={styles.sphereGlow} />
          </div>

          {/* Right: Text Content */}
          <div className={styles.textContent}>
            <p className="section-label">Who I Am</p>
            <h2 className={`section-title ${styles.title}`}>
              Passionate about building{" "}
              <span className="gradient-text">exceptional</span> digital experiences
            </h2>

            <p className={styles.bio}>{personalInfo.bio}</p>

            <p className={styles.bioExtra}>
              When I&apos;m not coding, you&apos;ll find me exploring the latest in 3D web tech,
              contributing to open source, or mentoring junior developers. I believe great
              software is built at the intersection of technical excellence and genuine empathy
              for users.
            </p>

            {/* Stats */}
            <div className={styles.statsGrid}>
              {personalInfo.stats.map((s) => (
                <AnimatedStat key={s.label} value={s.value} label={s.label} />
              ))}
            </div>

            {/* Action buttons */}
            <div className={styles.actions}>
              <a
                href={personalInfo.resumeLink}
                className="btn-primary"
                id="about-download-resume"
                download
              >
                Download Resume
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
              </a>
              <button
                className="btn-outline"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                id="about-lets-talk"
              >
                Let&apos;s Talk
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
