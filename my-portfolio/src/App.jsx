import { useEffect, useState } from "react";
import styles from "./app.module.css";
import logo from "./assets/Hossam Logo 1.svg";
import down from "./assets/down.svg";
import resume from "./assets/Hossam's CV.pdf";
import { motion, AnimatePresence } from "framer-motion";
import TextType from "../Animation";
import SplitText from "../Split";
import { LiveClock } from "./components/LiveClock";
import { MagneticButton } from "./components/MagneticButton";
import { AmbientBackground } from "./components/AmbientBackground";
import { ProjectsList } from "./components/ProjectsList";
import { SkillsCard } from "./components/SkillsCard";
import { playHapticTick } from "./utils/audio";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Elegant entrance timer: allows "Hello, World!" to type out cleanly
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1400);

    return () => clearTimeout(timer);
  }, []);

  const handleContactClick = () => {
    window.location.href = "mailto:hossamhassan2001.hh@gmail.com";
  };

  return (
    <>
      <AnimatePresence onExitComplete={() => setIsReady(true)}>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ y: "-100vh" }}
            transition={{ duration: 0.9, ease: [0.87, 0, 0.13, 1] }}
            style={{
              position: "fixed",
              inset: 0,
              width: "100vw",
              height: "100dvh",
              backgroundColor: "#000000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 9999,
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.96, y: -24, filter: "blur(6px)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                color: "#ffffff",
                fontSize: "1.5rem",
                fontWeight: "500",
                fontFamily: "Roboto, sans-serif",
                letterSpacing: "-0.01em",
              }}
            >
              <TextType
                text={"Hello, World!"}
                variableSpeed={{ min: 40, max: 90 }}
                deletingSpeed={30}
                pauseDuration={2500}
                showCursor={true}
                cursorCharacter="_"
                cursorBlinkDuration={0.7}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={styles.pageWrapper}>
        {/* Subtle architectural ambient background in center */}
        <AmbientBackground />

        {/* HEADER */}
        <motion.header
          className={styles.header}
          initial={{ opacity: 0, y: -24 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.left}>
            <img src={logo} alt="Hossam Logo" />
            <LiveClock />
          </div>

          <div className={styles.title}>PERSONAL PORTFOLIO</div>

          <MagneticButton onClick={handleContactClick} />
        </motion.header>

        {/* MAIN SPACER WITH AMBIENT CROSSHAIR */}
        <main className={styles.mainContent}></main>

        {/* FOOTER */}
        <footer className={styles.footer}>
          <div className={styles.p} style={{ textAlign: "left" }}>
            {isReady && (
              <SplitText
                tag="p"
                className={styles.p}
                splitType="words,lines"
                delay={20}
                duration={0.7}
                ease="power4.out"
                from={{ opacity: 0, y: 32 }}
                to={{ opacity: 1, y: 0 }}
                textAlign="left"
                startDelay={0.05}
                useScrollTrigger={false}
              >
                It's Hossam!
                <br />
                Software Engineer & Co-Founder of NORQUE STUDIOS™. I've delivered
                production-ready websites and React applications for businesses.
              </SplitText>
            )}
          </div>

          {/* PROJECTS LIST WITH SIBLING DIMMING & DUAL ARROW ANIMATION */}
          {isReady && <ProjectsList />}

          {/* FOOTER BOTTOM LINKS */}
          <motion.div
            className={styles.footerBottom}
            initial={{ opacity: 0, y: 16 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.footerLinks}>
              <a
                className={styles.footerLink}
                onMouseEnter={() => playHapticTick(860, 0.04)}
                href="https://www.linkedin.com/in/hossam-hassan80/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={down} alt="" aria-hidden="true" />
                <span className={styles.linkText}>LINKEDIN</span>
              </a>

              <a
                className={styles.footerLink}
                onMouseEnter={() => playHapticTick(860, 0.04)}
                href="https://github.com/Hoss008"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={down} alt="" aria-hidden="true" />
                <span className={styles.linkText}>GITHUB</span>
              </a>

              <a
                className={styles.footerLink}
                onMouseEnter={() => playHapticTick(860, 0.04)}
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={down} alt="" aria-hidden="true" />
                <span className={styles.linkText}>RESUME</span>
              </a>

              {/* INTERACTIVE SKILLS DRAWER */}
              <SkillsCard />
            </div>
          </motion.div>
        </footer>
      </div>
    </>
  );
}

export default App;
