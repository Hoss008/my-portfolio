import { useState } from "react";
import { motion } from "framer-motion";
import { playHapticTick } from "../utils/audio";
import styles from "./ProjectsList.module.css";

const PROJECTS = [
  {
    name: "Studio Juzenas",
    tag: "Architecture Studio",
    url: "https://juzenas.lt/",
  },
  {
    name: "Norque Studios™",
    tag: "Agency / Co-Founder",
    url: "https://norquestudios.com",
  },
  {
    name: "Fusion Form®",
    tag: "Creative Engineering",
    url: "https://www.fusionformad.com",
  },
  {
    name: "Makh Horizon",
    tag: "Corporate Platform",
    url: "https://amk-sol.com",
  },
  {
    name: "Clinicly Web",
    tag: "Healthcare SaaS",
    url: "https://github.com/Hoss008/clinicly-frontend",
  },
  {
    name: "React E-Commerce",
    tag: "Full-Stack Storefront",
    url: "https://github.com/Hoss008/react-ecommerce-project",
  },
  {
    name: "Invoicing SaaS",
    tag: "Financial SaaS",
    url: "https://github.com/Hoss008/invoice-system-for-my-agency",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function ProjectsList() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className={styles.brandsSection}>
      <h3 className={styles.brandsTitle}>projects I’ve Built</h3>
      <motion.ul
        className={styles.brandsList}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {PROJECTS.map((project, index) => {
          const isHovered = hoveredIndex === index;
          const isOtherHovered = hoveredIndex !== null && !isHovered;

          return (
            <motion.li key={project.name} variants={itemVariants}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.brandItem} ${isOtherHovered ? styles.dimmed : ""} ${
                  isHovered ? styles.active : ""
                }`}
                onMouseEnter={() => {
                  setHoveredIndex(index);
                  playHapticTick(800 + index * 45, 0.045);
                }}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className={styles.titleGroup}>
                  <span className={styles.name}>{project.name}</span>
                  <span className={styles.tag}>{project.tag}</span>
                </div>

                {/* Dual-arrow animation viewport */}
                <div className={styles.arrowBox} aria-hidden="true">
                  <svg
                    className={styles.arrowPrimary}
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 11L11 1M11 1H3M11 1V9"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <svg
                    className={styles.arrowSecondary}
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 11L11 1M11 1H3M11 1V9"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </a>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}
