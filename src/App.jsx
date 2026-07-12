import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Boot from "./components/Boot/Boot";
import Desktop from "./components/Desktop/Desktop";
import Cursor from "./components/Cursor/Cursor";

function App() {
  const [isBooting, setIsBooting] = useState(true);

  const finishBoot = useCallback(() => {
    setIsBooting(false);
  }, []);

  return (
    <>
      <Cursor />

      <AnimatePresence mode="wait">
        {isBooting ? (
          <Boot key="boot" onComplete={finishBoot} />
        ) : (
          <Desktop key="desktop" />
        )}
      </AnimatePresence>
    </>
  );
}

export default App;