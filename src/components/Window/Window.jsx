import { motion } from "framer-motion";
import { FaMinus, FaXmark } from "react-icons/fa6";
import "./Window.css";

export default function Window({
  title,
  children,
  onClose,
  onMinimise,
  width = 760,
}) {
  return (
    <motion.section
      className="os-window"
      style={{ width: `min(${width}px, calc(100vw - 32px))` }}
      drag
      dragMomentum={false}
      dragConstraints={{
        top: -80,
        right: 500,
        bottom: 420,
        left: -500,
      }}
      initial={{ opacity: 0, scale: 0.92, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 20 }}
      transition={{ duration: 0.22 }}
    >
      <header className="os-window__bar">
        <div className="os-window__identity">
          <span className="os-window__status" />
          <span>{title}</span>
        </div>

        <div className="os-window__controls">
          <button type="button" onClick={onMinimise} aria-label="Minimise">
            <FaMinus />
          </button>

          <button type="button" onClick={onClose} aria-label="Close">
            <FaXmark />
          </button>
        </div>
      </header>

      <div className="os-window__toolbar">
        <span>FILE</span>
        <span>VIEW</span>
        <span>ARRANGE</span>
        <span>HELP</span>
      </div>

      <div className="os-window__content">{children}</div>

      <footer className="os-window__footer">
        MAGI DRIVE / {title}
      </footer>
    </motion.section>
  );
}