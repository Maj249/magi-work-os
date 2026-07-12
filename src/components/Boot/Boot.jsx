import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./Boot.css";

const bootLines = [
  "INITIALIZING SYSTEM...",
  "MOUNTING CREATIVE ARCHIVE...",
  "LOADING SKETCHBOOKS...",
  "INDEXING OBJECTS...",
  "STARTING INTERFACE...",
  "SYSTEM READY.",
];

export default function Boot({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState([]);

  useEffect(() => {
    const timers = bootLines.map((line, index) =>
      setTimeout(() => {
        setVisibleLines((current) => [...current, line]);
      }, 450 * (index + 1))
    );

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 450 * bootLines.length + 1100);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <motion.main
      className="boot"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="boot__scanlines" />

      <section className="boot__terminal">
        <p className="boot__eyebrow">MAGI INDUSTRIES®</p>
        <h1>WORK_OS</h1>
        <p className="boot__version">VERSION 1.0 / BUILD 001</p>

        <div className="boot__divider" />

        <div className="boot__log">
          {visibleLines.map((line) => (
            <p key={line}>
              <span>&gt;</span> {line}
            </p>
          ))}

          <span className="boot__cursor">█</span>
        </div>
      </section>

      <p className="boot__footer">
        CREATIVE OPERATING SYSTEM — MELBOURNE
      </p>
    </motion.main>
  );
}