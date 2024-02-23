import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export const BasicsOfMotion = (): JSX.Element => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="flex flex-col items-center justify-center gap-8">
      <motion.button
        layout
        onClick={() => setIsVisible(!isVisible)}
        className="px-3 py-2 text-lg text-white rounded-md cursor-pointer bg-purple focus:outline-none"
      >
        Show/Hide
      </motion.button>

      <AnimatePresence mode="popLayout">
        {isVisible && (
          <motion.div
            initial={{
              rotate: 0,
              scale: 0,
              y: 0,
            }}
            animate={{
              rotate: 180,
              scale: 1,
              y: [0, 150, -150, -150, 0],
              transition: {
                duration: 2,
                ease: "backInOut",
                times: [0, 0.25, 0.75, 0.9, 1],
              },
            }}
            exit={{
              rotate: 0,
              scale: 0,
              transition: {
                duration: 1,
                ease: "easeInOut",
              },
            }}
            className="w-40 h-40 rounded-lg bg-gray-dark"
          />
        )}
      </AnimatePresence>
    </div>
  );
};
