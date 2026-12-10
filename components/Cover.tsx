"use client";

import Image from "next/image";
import { motion } from "motion/react";

// Garis lipatan flap diukur dari gambar amplop: sudut atas di 16,5% dan ujung V di 61,4% tinggi.
const FLAP = "polygon(0 0,100% 0,100% 16.5%,50% 61.4%,0 16.5%)";
const BODY = "polygon(0 16.5%,50% 61.4%,100% 16.5%,100% 100%,0 100%)";
// Gambar amplop pada desain lebih lebar dari kanvas (x -92, lebar 509 dari 360).
const BOX = { left: "-25.56%", width: "141.39%", top: 0, height: "99.72%" } as const;
const SIZE = "min(100vw, 100svh * 0.98, 620px)";

export function Cover({ opening, onOpen }: { opening: boolean; onOpen: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden"
      style={{ background: "radial-gradient(120% 90% at 50% 42%, #6a0716 0%, #4d0310 100%)" }}
      exit={{ y: "100%", opacity: 0.4, transition: { duration: 1.5, ease: [0.7, 0, 0.3, 1] } }}
    >
      <div className="absolute left-1/2 top-1/2" style={{ width: SIZE, aspectRatio: "360 / 362", translate: "-50% -50%", perspective: 1400 }}>
        {/* bagian dalam amplop yang terlihat saat flap terbuka */}
        <div className="absolute" style={{ ...BOX, clipPath: FLAP, background: "#350309" }} />
        {/* Halaman doa pembuka yang keluar dari amplop, bukan kartu nama mempelai. */}
        <motion.div
          className="absolute"
          style={{
            left: "25%",
            width: "50%",
            top: "4%",
            height: "92.2%",
            background: "#fff",
            border: "1px solid rgba(104, 18, 35, 0.12)",
            boxShadow: "0 9px 22px rgba(30, 0, 8, 0.2)",
          }}
          animate={{ y: opening ? "-38%" : "0%" }}
          transition={{ duration: 1.5, delay: opening ? 0.8 : 0, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/img/opening-prayer.webp"
            alt="Halaman doa pembuka dengan basmalah dan QS. Ar-Rum ayat 21"
            fill
            sizes="(max-width: 620px) 50vw, 310px"
            draggable={false}
            style={{ objectFit: "fill" }}
          />
        </motion.div>
        {/* badan amplop */}
        <div className="absolute" style={{ ...BOX, clipPath: BODY }}>
          <Image src="/img/cover-envelope.webp" alt="" fill priority sizes="(max-width: 620px) 141vw, 876px" style={{ objectFit: "fill" }} />
        </div>
        {/* flap: sisi depan membawa segel dan inisial, sisi belakang berupa bagian dalam flap */}
        <motion.div
          className="absolute"
          style={{ ...BOX, transformOrigin: "50% 0", transformStyle: "preserve-3d" }}
          animate={{ rotateX: opening ? -180 : 0 }}
          transition={{ duration: 1.8, ease: [0.45, 0, 0.2, 1] }}
        >
          <div className="absolute inset-0" style={{ clipPath: FLAP, backfaceVisibility: "hidden" }}>
            <Image src="/img/cover-envelope.webp" alt="" fill priority sizes="(max-width: 620px) 141vw, 876px" style={{ objectFit: "fill" }} />
          </div>
          <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
            <div className="absolute" style={{ left: "39.21%", top: "26.57%", width: "25.34%", height: "15.22%" }}>
              <Image src="/img/v/coverGF.webp" alt="" fill priority sizes="200px" style={{ objectFit: "contain" }} />
            </div>
            <motion.div
              className="absolute"
              style={{ left: "41.8%", top: "49%", width: "19.4%", height: "25.5%" }}
              animate={opening ? { scale: 1.1 } : { scale: [1, 1.05, 1] }}
              transition={opening ? { duration: 0.6 } : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image src="/img/wax-seal.webp" alt="" fill priority sizes="140px" style={{ objectFit: "contain" }} />
            </motion.div>
          </div>
          <div className="absolute inset-0" style={{ clipPath: FLAP, transform: "rotateY(180deg)", backfaceVisibility: "hidden", background: "linear-gradient(#4a0610,#3a050d)" }} />
        </motion.div>
        <motion.p
          className="absolute inset-x-0 text-center"
          style={{ top: "calc(100% + 14px)", color: "#ffe8f2", fontSize: 15 }}
          animate={{ opacity: opening ? 0 : [0.45, 1, 0.45] }}
          transition={opening ? { duration: 0.5 } : { duration: 3.4, repeat: Infinity }}
        >
          Ketuk untuk membuka undangan
        </motion.p>
      </div>
      <button type="button" onClick={onOpen} aria-label="Buka undangan" className="absolute inset-0 z-10 cursor-pointer" />
    </motion.div>
  );
}
