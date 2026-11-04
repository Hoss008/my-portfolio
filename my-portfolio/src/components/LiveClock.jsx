import { useState, useEffect, memo } from "react";
import styles from "./LiveClock.module.css";

function LiveClockComponent() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatTime = (date) =>
      date.toLocaleTimeString("en-US", {
        timeZone: "Africa/Cairo",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });

    const update = () => setTime(formatTime(new Date()));
    update();
    const intervalId = setInterval(update, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div
      className={styles.locationGroup}
      title="Cairo, Egypt • Available for new projects"
      aria-label="Cairo, Egypt local time"
    >
      <span className={styles.statusDotWrapper}>
        <span className={styles.statusDotRing}></span>
        <span className={styles.statusDotCore}></span>
      </span>
      <span className={styles.text}>{time || "12:00:00 PM"} CAI, EGYPT</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        className={styles.pinIcon}
        aria-hidden="true"
      >
        <path d="M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" />
      </svg>
    </div>
  );
}

export const LiveClock = memo(LiveClockComponent);
