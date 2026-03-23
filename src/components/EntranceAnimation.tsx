"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function EntranceAnimation() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Hide the animation after 3 seconds
    const timer = setTimeout(() => setShow(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="entrance-animation"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden pointer-events-none"
        >
          {/* Left Door */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 1.2, ease: [0.83, 0, 0.17, 1] }}
            className="absolute top-0 bottom-0 left-0 w-1/2 bg-[#0a0a0a] border-r border-pink/20 flex flex-col justify-center items-end pr-[2px]"
          >
            <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-heading font-extrabold tracking-widest text-glow-pink -mr-[130px] z-10">
              ANA GL
            </h1>
          </motion.div>
          
          {/* Right Door */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 1.2, ease: [0.83, 0, 0.17, 1] }}
            className="absolute top-0 bottom-0 right-0 w-1/2 bg-[#0a0a0a] border-l border-blue/20 flex flex-col justify-center items-start pl-[2px]"
          >
            <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-heading font-extrabold tracking-widest text-glow-blue -ml-[130px] z-10">
              AMOUR
            </h1>
          </motion.div>

          {/* Glowing Split Line */}
          <motion.div
            initial={{ height: "0%", opacity: 0 }}
            animate={{ height: "100%", opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute w-[2px] bg-gradient-to-b from-pink via-white to-blue blur-[2px] z-20"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
