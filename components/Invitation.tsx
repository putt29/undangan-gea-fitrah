"use client";

import { AnimatePresence, MotionConfig } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { invitation } from "@/lib/config";
import { Cover } from "./Cover";
import { MusicButton } from "./MusicButton";
import { InvitationDesign } from "./InvitationDesign";

type Phase = "closed" | "opening" | "open";

export function Invitation() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [showCover, setShowCover] = useState(true);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    document.documentElement.style.overflow = phase === "open" ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [phase]);

  const open = useCallback(() => {
    if (phase !== "closed") return;
    setPhase("opening");
    const player = audio.current;
    if (player) {
      try {
        player.currentTime = 0;
      } catch {
        // Jika metadata belum siap, audio tetap mulai dari awal saat diputar.
      }
      player.play().catch(() => {});
    }
    window.scrollTo(0, 0);
  }, [phase]);

  const finishOpening = useCallback(() => {
    setShowCover(false);
  }, []);

  const toggle = () => {
    const currentAudio = audio.current;
    if (!currentAudio) return;
    if (currentAudio.paused) currentAudio.play().catch(() => {});
    else currentAudio.pause();
  };

  return (
    <MotionConfig reducedMotion="user">
      <audio ref={audio} src={invitation.musicSrc} loop preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <main className="paper" inert={phase !== "open"}>
        <InvitationDesign />
      </main>
      {phase !== "closed" && <MusicButton playing={playing} onToggle={toggle} />}
      <AnimatePresence onExitComplete={() => setPhase("open")}>
        {showCover && (
          <Cover key="cover" opening={phase === "opening"} onOpen={open} onComplete={finishOpening} />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
