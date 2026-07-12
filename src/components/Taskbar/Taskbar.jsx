import { useEffect, useState } from "react";
import { FaVolumeHigh, FaWifi } from "react-icons/fa6";
import "./Taskbar.css";

export default function Taskbar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <footer className="taskbar">
      <button className="taskbar__start" type="button">
        <span className="taskbar__mark">M</span>
        START
      </button>

      <div className="taskbar__application">
        MAGI'S WORK_OS
      </div>

      <div className="taskbar__system">
        <FaWifi />
        <FaVolumeHigh />
        <time>{formattedTime}</time>
      </div>
    </footer>
  );
}