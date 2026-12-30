import { useEffect, useRef } from "react";
import styles from "./AmbientBackground.module.css";

export function AmbientBackground() {
  const containerRef = useRef(null);
  const glowRef = useRef(null);
  const posRef = useRef({ currentX: -500, currentY: -500, targetX: -500, targetY: -500 });

  useEffect(() => {
    let animationFrameId;

    const handlePointerMove = (e) => {
      posRef.current.targetX = e.clientX;
      posRef.current.targetY = e.clientY;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // Smooth linear interpolation (lerp) loop
    const render = () => {
      const pos = posRef.current;
      const ease = 0.08;

      pos.currentX += (pos.targetX - pos.currentX) * ease;
      pos.currentY += (pos.targetY - pos.currentY) * ease;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${pos.currentX}px, ${pos.currentY}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div ref={containerRef} className={styles.ambientContainer} aria-hidden="true">
      {/* Smooth glowing cursor spotlight */}
      <div ref={glowRef} className={styles.spotlight} />

      {/* Subtle minimalist brutalist grid overlay */}
      <div className={styles.gridOverlay}>
        <div className={styles.gridLineLeft} />
        <div className={styles.gridLineRight} />
      </div>

      {/* Editorial aesthetic watermark in center */}
      {/* <div className={styles.watermark}>
        <span className={styles.coordText}>30°02′44″N 31°14′26″E — CAIRO, EG</span>
        <div className={styles.crosshair}>
          <span className={styles.chH} />
          <span className={styles.chV} />
        </div>
      </div> */}
    </div>
  );
}
