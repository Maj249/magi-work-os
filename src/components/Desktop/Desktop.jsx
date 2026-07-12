import { motion } from "framer-motion";
import {
  FaFolderOpen,
  FaPenRuler,
  FaCube,
  FaFlask,
  FaImage,
  FaFilePdf,
  FaEnvelope,
  FaTrashCan,
} from "react-icons/fa6";
import Taskbar from "../Taskbar/Taskbar";
import "./Desktop.css";

const desktopItems = [
  { name: "ARCHIVE", icon: FaFolderOpen },
  { name: "SKETCHBOOKS", icon: FaPenRuler },
  { name: "OBJECTS", icon: FaCube },
  { name: "EXPERIMENTS", icon: FaFlask },
  { name: "PHOTOGRAPHY", icon: FaImage },
  { name: "RESUME.PDF", icon: FaFilePdf },
  { name: "CONTACT.EXE", icon: FaEnvelope },
  { name: "RECYCLE BIN", icon: FaTrashCan },
];

export default function Desktop() {
  return (
    <motion.main
      className="desktop"
      initial={{ opacity: 0, scale: 1.015 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75 }}
    >
      <div className="desktop__texture" />

      <header className="desktop__header">
        <p>MAGI INDUSTRIES®</p>
        <p>WORK_OS v1.0</p>
      </header>

      <section className="desktop__icons">
        {desktopItems.map(({ name, icon: Icon }, index) => (
          <motion.button
            className="desktop-icon"
            type="button"
            key={name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * index }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="desktop-icon__image">
              <Icon />
            </span>
            <span>{name}</span>
          </motion.button>
        ))}
      </section>

      <section className="desktop__statement">
        <p>CREATIVE ARCHIVE</p>
        <h1>MAGI'S<br />WORK_OS</h1>
        <span>SELECT A FILE TO BEGIN.</span>
      </section>

      <Taskbar />
    </motion.main>
  );
}