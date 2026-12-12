"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { createContext, useContext, type CSSProperties, type ReactNode } from "react";
import type { Item } from "@/lib/layout";

const Ctx = createContext({ y0: 0, h: 1 });
export const useStage = () => useContext(Ctx);

/** Piksel desain (kanvas lebar 360) menjadi satuan yang ikut lebar kolom undangan. */
export const cq = (n: number) => `${((n / 360) * 100).toFixed(3)}cqw`;

/** Satu bagian desain. Anak-anaknya diposisikan memakai koordinat desain Canva (lebar 360). */
export function Stage({ y0, h, bg, label, children }: { y0: number; h: number; bg: string; label: string; children: ReactNode }) {
  return (
    <section aria-label={label} className="stage" style={{ aspectRatio: `360 / ${h}`, background: bg }}>
      <Ctx.Provider value={{ y0, h }}>{children}</Ctx.Provider>
    </section>
  );
}

export function place(y0: number, H: number, x: number, y: number, w: number, h: number): CSSProperties {
  return { left: `${x / 3.6}%`, top: `${((y - y0) / H) * 100}%`, width: `${w / 3.6}%`, height: `${(h / H) * 100}%` };
}

type LProps = { it: Item; alt?: string; z?: number; fade?: boolean; sway?: number; priority?: boolean };

/** Latar polos pada bagian tertentu halaman (putih, peach, marun) sesuai urutan tumpukan di desain. */
export function RectLayer({ x, y, w, h, color, z }: { x: number; y: number; w: number; h: number; color: string; z: number }) {
  const { y0, h: H } = useStage();
  return <div className="layer" style={{ ...place(y0, H, x, y, w, h), background: color, zIndex: z }} />;
}

/** Lapisan gambar dengan posisi, ukuran, putaran/cermin, dan urutan tumpukan persis seperti di desain. */
export function L({ it, alt = "", z, fade = it.fade, sway = it.sway, priority }: LProps) {
  const { y0, h: H } = useStage();
  return (
    <div className="layer" style={{ ...place(y0, H, it.x, it.y, it.w, it.h), zIndex: z ?? it.z }}>
      <motion.div
        className="absolute inset-0"
        initial={fade ? { opacity: 0 } : false}
        whileInView={fade ? { opacity: 1 } : undefined}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.7 }}
        animate={sway ? { rotate: [0, sway, 0, -sway, 0], transition: { duration: 15, repeat: Infinity, ease: "easeInOut" } } : undefined}
      >
        <Image src={it.src} alt={alt} fill sizes={`${Math.ceil(it.w * 1.2)}px`} priority={priority} draggable={false} style={{ objectFit: "contain" }} />
      </motion.div>
    </div>
  );
}

/** Kotak tak terlihat pada koordinat desain, untuk teks hidup, tautan, dan kolom isian di atas gambar. */
export function Box({ x, y, w, h, z = 1000000, style, children }: { x: number; y: number; w: number; h: number; z?: number; style?: CSSProperties; children?: ReactNode }) {
  const { y0, h: H } = useStage();
  return (
    <div style={{ position: "absolute", ...place(y0, H, x, y, w, h), zIndex: z, ...style }}>
      {children}
    </div>
  );
}
