"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const frames = [
  "/svg/Sitting.svg",
  "/svg/Sitting_with_tongue_out.svg",
  "/svg/Standing_with_tongue_out.svg",
  "/svg/Standing.svg",
];

export default function DogAnimation() {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }, 300);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.img
          key={frameIndex}
          src={frames[frameIndex]}
          alt="Dog mascot"
          className="w-56 h-56 md:w-72 md:h-72"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.25 }}
        />
      </AnimatePresence>
      <p className="mt-4 text-gray-700 text-center text-lg md:text-xl">
        Yay! Your treat is received 🎉
      </p>
    </div>
  );
}
