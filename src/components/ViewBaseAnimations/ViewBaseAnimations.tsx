import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { clsx } from "clsx";

export const ViewBaseAnimations = (): JSX.Element => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
  });

  return (
    <div className="flex flex-col items-center justify-center w-full h-full gap-8">
      <div className="w-full h-screen" />
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="h-[100vh] w-full bg-black"
      ></motion.div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className={clsx(
          "w-full h-screen transition-all duration-1000 bg-orange",
          {
            "bg-blue": isInView,
          }
        )}
      ></motion.div>
    </div>
  );
};
