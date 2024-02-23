import { motion, useAnimationControls } from "framer-motion";

export const AnimationControls = (): JSX.Element => {
  const controls = useAnimationControls();

  const variants = {
    initial: { rotate: 0 },
    animate: { rotate: 180 },
  };

  const handleClick = () => {
    console.log("clicked");
    controls.start("animate");
  };

  return (
    <div className="flex flex-col items-center justify-center gap-8">
      <button
        onClick={handleClick}
        className="px-3 py-2 text-lg text-white rounded-md cursor-pointer bg-purple focus:outline-none"
      >
        Flip it
      </button>
      <motion.div
        initial="initial"
        animate={controls}
        variants={variants}
        className="w-[150px] h-[150px] bg-black"
      ></motion.div>
    </div>
  );
};
