"use client";

import { useState, useEffect } from "react";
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
    }, 300); // Adjust timing for smooth animation

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center mt-6 p-6 bg-white rounded-xl shadow-lg">
      <AnimatePresence mode="wait">
        <motion.img
          key={frameIndex}
          src={frames[frameIndex]}
          alt="Dog mascot"
          className="w-48 h-48 md:w-64 md:h-64"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2 }}
        />
      </AnimatePresence>
      <p className="mt-4 text-gray-600 text-center">
        Yay! Your treat is received 🎉
      </p>
    </div>
  );
}
