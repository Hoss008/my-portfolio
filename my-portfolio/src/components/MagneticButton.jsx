import { useRef, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import mail from "../assets/mail.svg";
import { playHapticTick } from "../utils/audio";
import styles from "./MagneticButton.module.css";

export function MagneticButton({ onClick }) {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth elastic spring physics
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = (e.clientX - centerX) * 0.28;
    const distanceY = (e.clientY - centerY) * 0.28;

    x.set(distanceX);
    y.set(distanceY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    playHapticTick(960, 0.06);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      className={styles.button}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        x: springX,
        y: springY,
      }}
      whileTap={{ scale: 0.96 }}
      aria-label="Get in touch via email"
    >
      <span className={styles.label}>GET IN TOUCH</span>
      <motion.img
        src={mail}
        alt=""
        aria-hidden="true"
        className={styles.icon}
        animate={
          isHovered
            ? {
                x: [0, 3, -1, 2, 0],
                y: [0, -2, 1, -1, 0],
                rotate: [0, 8, -4, 6, 0],
              }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={{ duration: 0.5, ease: "easeInOut" }}
      />
    </motion.button>
  );
}
