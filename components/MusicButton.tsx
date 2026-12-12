"use client";

import { motion } from "motion/react";

export function MusicButton({
  playing,
  onToggle,
}: {
  playing: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={playing ? "Jeda musik" : "Putar musik"}
      aria-pressed={playing}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.9 }}
      className="fixed z-40 grid h-12 w-12 place-items-center rounded-full border-2 border-[#ffe8f2] bg-[#640a0b] text-[#ffe8f2] shadow-lg"
      style={{
        top: "max(1rem, env(safe-area-inset-top))",
        right: "max(1rem, calc((100vw - 430px) / 2 + 1rem))",
      }}
    >
      {playing ? (
        <span aria-hidden className="flex h-5 items-end gap-[3px]">
          {[0, 1, 2].map((i) => (
            <motion.i
              key={i}
              className="block w-[3px] rounded-sm bg-current"
              animate={{ height: ["35%", "100%", "50%", "85%", "35%"] }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                delay: i * 0.18,
                ease: "easeInOut",
              }}
            />
          ))}
        </span>
      ) : (
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="currentColor"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
      )}
    </motion.button>
  );
}
