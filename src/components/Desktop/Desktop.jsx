import ProjectViewer from "../ProjectViewer/ProjectViewer";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
import Window from "../Window/Window";
import { projects } from "../../data/projects";
import "./Desktop.css";

const desktopItems = [
  { id: "archive", name: "ARCHIVE", icon: FaFolderOpen },
  { id: "sketchbooks", name: "SKETCHBOOKS", icon: FaPenRuler },
  { id: "objects", name: "OBJECTS", icon: FaCube },
  { id: "experiments", name: "EXPERIMENTS", icon: FaFlask },
  { id: "photography", name: "PHOTOGRAPHY", icon: FaImage },
  { id: "resume", name: "RESUME.PDF", icon: FaFilePdf },
  { id: "contact", name: "CONTACT.EXE", icon: FaEnvelope },
  { id: "bin", name: "RECYCLE BIN", icon: FaTrashCan },
];

export default function Desktop() {
  const [activeWindow, setActiveWindow] = useState(null);
const [selectedProject, setSelectedProject] = useState(null);
  function openItem(id) {
    setActiveWindow(id);
  }

  function closeWindow() {
  function openProject(project) {
  setSelectedProject(project);
}

function closeProject() {
  setSelectedProject(null);
}

function showPreviousProject() {
  const currentIndex = projects.findIndex(
    (project) => project.id === selectedProject.id
  );

  const previousIndex =
    currentIndex === 0 ? projects.length - 1 : currentIndex - 1;

  setSelectedProject(projects[previousIndex]);
}

function showNextProject() {
  const currentIndex = projects.findIndex(
    (project) => project.id === selectedProject.id
  );

  const nextIndex =
    currentIndex === projects.length - 1 ? 0 : currentIndex + 1;

  setSelectedProject(projects[nextIndex]);
}
    setActiveWindow(null);
  }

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
        {desktopItems.map(({ id, name, icon: Icon }, index) => (
          <motion.button
            className="desktop-icon"
            type="button"
            key={id}
            onClick={() => onOpenProject(project)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * index }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.96 }}
            onDoubleClick={() => openItem(id)}
            onClick={() => openItem(id)}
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
        <h1>
          MAGI'S
          <br />
          WORK_OS
        </h1>
        <span>SELECT A FILE TO BEGIN.</span>
      </section>

      <AnimatePresence>
        {activeWindow === "archive" && (
          <Window
            key="archive"
            onClick={() => onOpenProject(project)}
            title="ARCHIVE"
            onClose={closeWindow}
            onMinimise={closeWindow}
          >
           <ArchiveContent onOpenProject={openProject} />
          </Window>
        )}

        {activeWindow && activeWindow !== "archive" && (
          <Window
            key={activeWindow}
            onClick={() => onOpenProject(project)}
            title={activeWindow.toUpperCase()}
            onClose={closeWindow}
            onMinimise={closeWindow}
            width={520}
          >
            <PlaceholderContent title={activeWindow} />
          </Window>
        )}
      </AnimatePresence>
<AnimatePresence>
  {selectedProject && (
    <ProjectViewer
      key={selectedProject.id}
      onClick={() => onOpenProject(project)}
      project={selectedProject}
      onClose={closeProject}
      onPrevious={showPreviousProject}
      onNext={showNextProject}
    />
  )}
</AnimatePresence>
      <Taskbar />
    </motion.main>
  );
}

function ArchiveContent({ onOpenProject }) {
  return (
    <div className="archive">
      <header className="archive__header">
        <div>
          <p>MAGI DRIVE / COMPLETE ARCHIVE</p>
          <h2>SELECTED WORK</h2>
        </div>

        <span>{projects.length} ITEMS</span>
      </header>

      <div className="archive__grid">
        {projects.map((project, index) => (
          <motion.button
            className="project-card"
            type="button"
            key={project.id}
            onClick={() => onOpenProject(project)}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
          >
            <div className="project-card__image">
              {project.image ? (
                <img src={project.image} alt={project.title} />
              ) : (
                <span>IMAGE_PENDING</span>
              )}

              <strong>0{project.id}</strong>
            </div>

            <div className="project-card__details">
              <h3>{project.title}</h3>
              <p>{project.category}</p>
              <span>{project.year}</span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function PlaceholderContent({ title }) {
  const messages = {
    sketchbooks: "SKETCH ARCHIVE CURRENTLY BEING INDEXED.",
    objects: "OBJECT FILES CURRENTLY BEING INDEXED.",
    experiments: "EXPERIMENTAL DATA CURRENTLY BEING INDEXED.",
    photography: "PHOTOGRAPHIC ARCHIVE CURRENTLY BEING INDEXED.",
    resume: "RESUME.PDF WILL BE ADDED BEFORE RELEASE.",
    contact: "CONTACT TERMINAL COMING ONLINE SOON.",
    bin: "NOTHING DELETED. EVERY BAD IDEA MAY BECOME A GOOD ONE.",
  };

  return (
    <div className="placeholder-window">
      <p>DIRECTORY: {title.toUpperCase()}</p>
      <h2>{messages[title]}</h2>
      <span>STATUS: UNDER CONSTRUCTION</span>
    </div>
  );
}