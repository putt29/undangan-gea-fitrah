"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { NAMED } from "@/lib/layout";
import { cq, place, useStage } from "@/components/ui/stage";

const OFFSET = 385; // jarak awal kartu di bawah posisi akhir (piksel desain)
const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Kartu nama berada di belakang amplop dan naik perlahan keluar dari amplop saat bagian ini terlihat.
 * Bingkai tetap di belakang amplop; teks nama berada di depan seperti di desain dan muncul menyusul.
 */
export function NameCard() {
  const { y0, h: H } = useStage();
  const f = NAMED.nameFrame;
  const t = NAMED.nameText;
  const bottom = NAMED.envelope.y + NAMED.envelope.h; // kartu tidak boleh terlihat di bawah amplop
  const boxH = bottom - f.y;
  const inBox = (it: { x: number; y: number; w: number; h: number }) => ({
    left: `${it.x / 3.6}%`, top: `${((it.y - f.y) / boxH) * 100}%`, width: `${it.w / 3.6}%`, height: `${(it.h / boxH) * 100}%`,
  });
  const wrapper = { ...place(y0, H, 0, f.y, 360, boxH), overflow: "hidden" as const };

  return (
    <>
      <motion.div className="layer" style={{ ...wrapper, zIndex: f.z }} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.3 }}>
        <motion.div
          className="absolute"
          style={inBox(f)}
          variants={{ hidden: { y: cq(OFFSET) }, shown: { y: "0cqw", transition: { duration: 3.8, delay: 0.3, ease: EASE } } }}
        >
          <Image src={f.src} alt="" fill sizes={`${Math.ceil(f.w * 1.2)}px`} draggable={false} style={{ objectFit: "contain" }} />
        </motion.div>
      </motion.div>
      <motion.div className="layer" style={{ ...wrapper, zIndex: t.z }} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.3 }}>
        <motion.div
          className="absolute"
          style={inBox(t)}
          variants={{
            hidden: { y: cq(OFFSET), opacity: 0 },
            shown: { y: "0cqw", opacity: 1, transition: { y: { duration: 3.8, delay: 0.3, ease: EASE }, opacity: { duration: 1.6, delay: 2 } } },
          }}
        >
          <Image src={t.src} alt="" fill sizes={`${Math.ceil(t.w * 1.2)}px`} draggable={false} style={{ objectFit: "contain" }} />
        </motion.div>
      </motion.div>
    </>
  );
}
