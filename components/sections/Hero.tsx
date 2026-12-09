"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { invitation } from "@/lib/config";
import { eventDateText, eventTimeText } from "@/lib/date";
import { R, V } from "@/lib/layout";
import { L, Stage, place, useStage } from "@/components/ui/stage";

/** Kartu nama berada di belakang amplop, lalu naik perlahan keluar dari amplop saat bagian ini terlihat. */
function NameCard() {
  const { y0, h: H } = useStage();
  const c = V.nameCard;
  const bottom = 1345; // tepi bawah amplop: kartu tidak boleh terlihat di bawahnya
  return (
    <motion.div
      className="layer"
      style={{ ...place(y0, H, c.x, c.y, c.w, bottom - c.y), zIndex: c.z, overflow: "hidden" }}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.35 }}
    >
      <motion.div
        className="absolute left-0 top-0 w-full"
        style={{ height: `${(c.h / (bottom - c.y)) * 100}%` }}
        variants={{ hidden: { y: "95%" }, shown: { y: "0%", transition: { duration: 3.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] } } }}
      >
        <Image src={c.src} alt="" fill sizes={`${Math.ceil(c.w * 1.2)}px`} draggable={false} style={{ objectFit: "contain" }} />
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <Stage y0={720} h={737} bg="#ffdad9" label="Mempelai">
      <p className="sr-only">{invitation.bride} dan {invitation.groom}. {eventDateText()}, pukul {eventTimeText()}.</p>
      <NameCard />
      <L it={R.p32} />
      <L it={V.date} />
      <L it={R.p33} sway={0.8} />
      <L it={R.p34} sway={1.5} />
      <L it={R.p35} sway={1.5} />
      <L it={R.p36} />
    </Stage>
  );
}
