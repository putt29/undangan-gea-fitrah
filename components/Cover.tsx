"use client";

import Image from "next/image";
import { motion, useAnimationControls } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Garis lipatan flap diukur dari gambar amplop: sudut atas di 16,5% dan ujung V di 61,4% tinggi.
const FLAP = "polygon(0 0,100% 0,100% 16.5%,50% 61.4%,0 16.5%)";
const BODY = "polygon(0 16.5%,50% 61.4%,100% 16.5%,100% 100%,0 100%)";
// Gambar amplop pada desain lebih lebar dari kanvas (x -92, lebar 509 dari 360).
const BOX = { left: "-25.56%", width: "141.39%", top: 0, height: "99.72%" } as const;
const SIZE = "min(100vw, 100svh * 0.98, 620px)";
const PRAYER_WIDTH = 720;
const PRAYER_HEIGHT = 1335;
const PRAYER_HEIGHT_RATIO = PRAYER_HEIGHT / PRAYER_WIDTH;
const CONTAINER_HEIGHT_RATIO = 362 / 360;
const PAGE_HEIGHT = (0.5 * PRAYER_HEIGHT_RATIO) / CONTAINER_HEIGHT_RATIO;
const PAGE_TOP = (1 - PAGE_HEIGHT) / 2;

const wait = (duration: number) => new Promise<void>((resolve) => window.setTimeout(resolve, duration));

export function Cover({ opening, onOpen }: { opening: boolean; onOpen: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pageControls = useAnimationControls();
  const [pageInFront, setPageInFront] = useState(false);

  useEffect(() => {
    let cancelled = false;

    if (!opening) {
      setPageInFront(false);
      pageControls.set({ y: 0, scale: 1, opacity: 1 });
      return;
    }

    const animatePage = async () => {
      // Biarkan flap selesai terbuka (durasi flap 1,8 detik) sebelum kertas bergerak.
      await wait(1900);
      if (cancelled) return;

      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0 || rect.height <= 0) return;

      const basePageWidth = rect.width * 0.5;
      const basePageHeight = rect.height * PAGE_HEIGHT;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const baseTop = rect.top + rect.height * PAGE_TOP;

      // Ukuran akhir mempertimbangkan lebar DAN tinggi viewport agar seluruh halaman terlihat.
      const fitScale = Math.min(
        (viewportWidth * 0.92) / basePageWidth,
        (viewportHeight * 0.92) / basePageHeight,
      );

      // Saat kertas keluar, ia sedikit lebih besar. Sesudah seluruh halaman terlihat,
      // kertas melakukan zoom-out ke ukuran pas layar.
      const emergeScale = fitScale * 1.06;
      const emergeTop = Math.max(12, (viewportHeight - basePageHeight * emergeScale) / 2);
      const emergeY = emergeTop - baseTop;
      const finalTop = (viewportHeight - basePageHeight * fitScale) / 2;
      const finalY = finalTop - baseTop;

      // Letakkan halaman di atas flap dan badan amplop SEBELUM kertas bergerak.
      // Ini mencegah bagian atas halaman tertutup/cropped oleh lapisan amplop.
      setPageInFront(true);
      await wait(50);
      if (cancelled) return;

      // TAHAP 1: kertas ditarik keluar dari amplop. Seluruh sisi atas tetap berada
      // di dalam viewport; transform-origin di atas menjaga tepi atas tidak terpotong.
      await pageControls.start({
        y: emergeY,
        scale: emergeScale,
        transition: { duration: 1.25, ease: [0.22, 1, 0.36, 1] },
      });
      if (cancelled) return;

      // TAHAP 2: setelah halaman keluar sepenuhnya, zoom-out ke ukuran yang pas
      // dengan layar. Seluruh halaman tetap utuh dan terpusat.
      await pageControls.start({
        y: finalY,
        scale: fitScale,
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      });
    };

    void animatePage();
    return () => {
      cancelled = true;
    };
  }, [opening, pageControls]);

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden"
      style={{ background: "radial-gradient(120% 90% at 50% 42%, #6a0716 0%, #4d0310 100%)" }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
    >
      <div
        ref={containerRef}
        className="absolute left-1/2 top-1/2"
        style={{ width: SIZE, aspectRatio: "360 / 362", translate: "-50% -50%", perspective: 1400 }}
      >
        {/* bagian dalam amplop yang terlihat saat flap terbuka */}
        <div className="absolute" style={{ ...BOX, clipPath: FLAP, background: "#350309" }} />

        {/* Halaman doa: muncul di depan lapisan amplop, keluar utuh, lalu zoom-out. */}
        <motion.div
          className="absolute"
          animate={pageControls}
          style={{
            left: "25%",
            width: "50%",
            top: `${PAGE_TOP * 100}%`,
            height: `${PAGE_HEIGHT * 100}%`,
            zIndex: pageInFront ? 60 : 0,
            transformOrigin: "50% 0%",
            background: "#fff",
            border: "1px solid rgba(104, 18, 35, 0.12)",
            boxShadow: pageInFront ? "0 12px 28px rgba(30, 0, 8, 0.18)" : "0 9px 22px rgba(30, 0, 8, 0.2)",
            willChange: opening ? "transform" : "auto",
          }}
        >
          <Image
            src="/img/opening-prayer.webp"
            alt="Halaman doa pembuka dengan basmalah dan QS. Ar-Rum ayat 21"
            fill
            sizes="100vw"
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
