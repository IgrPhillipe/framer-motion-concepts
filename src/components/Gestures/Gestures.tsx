import { motion } from "framer-motion";

export const Gestures = (): JSX.Element => {
  return (
    <div className="flex flex-col items-center justify-center gap-8">
      <motion.button
        whileHover={{
          scale: 1.1,
          backgroundColor: "purple",
          color: "white",
        }}
        transition={{
          duration: 0.125,
          ease: "easeInOut",
        }}
        className="px-3 py-2 text-lg text-white rounded-md cursor-pointer bg-purple focus:outline-none"
      >
        While Hover
      </motion.button>

      <motion.button
        whileTap={{
          scale: 0.95,
          rotate: 2.5,
        }}
        className="px-3 py-2 text-lg text-white rounded-md cursor-pointer bg-purple focus:outline-none"
      >
        While Tap
      </motion.button>
    </div>
  );
};
