"use client";

import { useEffect, useRef, useState } from "react";
import { skills } from "@/lib/data";
import styles from "./Skills.module.css";

function useInView(threshold = 0.15) {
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

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setTimeout(() => setAnimated(true), delay); }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={styles.skillItem}>
      <div className={styles.skillHeader}>
        <span className={styles.skillName}>{name}</span>
        <span className={styles.skillLevel}>{level}%</span>
      </div>
      <div className={styles.skillBar}>
        <div
          className={styles.skillFill}
          style={{ width: animated ? `${level}%` : "0%", transitionDelay: `${delay}ms` }}
        />
      </div>
    </div>
  );
}

function SkillCard({ category, icon, items, index }: {
  category: string; icon: string; items: { name: string; level: number }[]; index: number;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={styles.cardWrapper}
      style={{ animationDelay: `${index * 0.15}s` }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div className={`${styles.card} ${flipped ? styles.flipped : ""}`}>
        {/* Front */}
        <div className={styles.cardFront}>
          <div className={styles.cardIcon}>{icon}</div>
          <h3 className={styles.cardCategory}>{category}</h3>
          <div className={styles.cardTags}>
            {items.map((item) => (
              <span key={item.name} className={styles.tag}>{item.name}</span>
            ))}
          </div>
          <div className={styles.flipHint}>Hover to see levels →</div>
        </div>

        {/* Back */}
        <div className={styles.cardBack}>
          <h3 className={styles.cardCategory}>{category} Proficiency</h3>
          <div className={styles.skillsList}>
            {items.map((item, i) => (
              <SkillBar key={item.name} name={item.name} level={item.level} delay={i * 80} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" className={`section ${styles.skills}`}>
      <div className={`glow-orb ${styles.orb}`} />

      <div className="container">
        <div className={styles.header}>
          <p className="section-label">My Expertise</p>
          <h2 className="section-title">
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            A curated selection of technologies I&apos;ve mastered over years of building
            real-world projects. Hover over a card to see proficiency levels.
          </p>
        </div>

        <div
          ref={ref}
          className={`${styles.grid} ${inView ? styles.visible : ""}`}
        >
          {skills.map((skill, i) => (
            <SkillCard
              key={skill.category}
              category={skill.category}
              icon={skill.icon}
              items={skill.items}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
