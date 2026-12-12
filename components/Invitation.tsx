"use client";

import { AnimatePresence, MotionConfig } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { invitation } from "@/lib/config";
import { Cover } from "./Cover";
import { MusicButton } from "./MusicButton";
import { ShareButton } from "./ShareButton";
import { Page } from "./Page";

type Phase = "closed" | "opening" | "open";

export function Invitation() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [showCover, setShowCover] = useState(true);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  // Halaman tidak bisa digulir selama amplop belum terbuka.
  useEffect(() => {
    document.documentElement.style.overflow = phase === "open" ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [phase]);

  const open = useCallback(() => {
    if (phase !== "closed") return;
    setPhase("opening");
    audio.current?.play().catch(() => {}); // dipanggil langsung dari interaksi pengguna
    window.scrollTo(0, 0);
    window.setTimeout(() => setShowCover(false), 2200);
  }, [phase]);

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  };

  return (
    <MotionConfig reducedMotion="user">
      <audio
        ref={audio}
        src={invitation.musicSrc}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <main className="paper" inert={phase !== "open"}>
        <Page />
      </main>
      {phase === "open" && <ShareButton />}
      {phase !== "closed" && <MusicButton playing={playing} onToggle={toggle} />}
      <AnimatePresence onExitComplete={() => setPhase("open")}>
        {showCover && <Cover key="cover" opening={phase === "opening"} onOpen={open} />}
      </AnimatePresence>
    </MotionConfig>
  );
}
