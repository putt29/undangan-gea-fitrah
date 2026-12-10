"use client";

import Image from "next/image";
import { motion, useAnimationControls } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Geometri flap dan badan amplop mengikuti aset cover-envelope.webp.
const FLAP = "polygon(0 0,100% 0,100% 16.5%,50% 61.4%,0 16.5%)";
const BODY = "polygon(0 16.5%,50% 61.4%,100% 16.5%,100% 100%,0 100%)";
const BOX = { left: "-25.56%", width: "141.39%", top: 0, height: "99.72%" } as const;
const SIZE = "min(100vw, 100svh * 0.98, 620px)";

// opening-prayer.webp berukuran 720 x 1335 px.
const PRAYER_RATIO = 1335 / 720;
const CONTAINER_RATIO = 362 / 360;
const PAGE_HEIGHT = (0.5 * PRAYER_RATIO) / CONTAINER_RATIO;
const PAGE_TOP = (1 - PAGE_HEIGHT) / 2;

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));
const nextPaint = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

type CoverProps = {
  opening: boolean;
  onOpen: () => void;
  onComplete: () => void;
};

export function Cover({ opening, onOpen, onComplete }: CoverProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pageControls = useAnimationControls();
  const [pageAboveEnvelope, setPageAboveEnvelope] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let startTimer: number | undefined;

    if (!opening) {
      setPageAboveEnvelope(false);
      pageControls.set({ y: 0, scale: 1, opacity: 1 });
      return;
    }

    const revealPage = async () => {
      // Tunggu flap selesai membuka sebelum kertas mulai ditarik.
      await wait(1850);
      if (cancelled) return;

      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0 || rect.height <= 0) return;

      const viewportWidth = window.visualViewport?.width ?? window.innerWidth;
      const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
      const pageWidth = rect.width * 0.5;
      const pageHeight = rect.height * PAGE_HEIGHT;
      const pageTopOnScreen = rect.top + rect.height * PAGE_TOP;

      // Tahap tarik: halaman dibawa ke ukuran fokus yang hampir memenuhi layar,
      // tetapi masih menyisakan ruang aman agar keempat tepinya terlihat utuh.
      const pullScale = Math.min(
        (viewportWidth * 0.98) / pageWidth,
        (viewportHeight * 0.92) / pageHeight,
      );
      const pulledTop = (viewportHeight - pageHeight * pullScale) / 2;
      const pullY = pulledTop - pageTopOnScreen;

      // Tahap akhir: zoom-out ke ukuran yang lebih lega dan pas di layar.
      const fitScale = Math.min(
        (viewportWidth * 0.9) / pageWidth,
        (viewportHeight * 0.84) / pageHeight,
      );
      const fittedTop = (viewportHeight - pageHeight * fitScale) / 2;
      const fitY = fittedTop - pageTopOnScreen;

      // Letakkan seluruh lembar di depan flap dan badan amplop SEBELUM bergerak.
      // Tidak ada clip-path/overflow pada halaman, sehingga tepi atas tidak terpotong.
      setPageAboveEnvelope(true);
      await nextPaint();
      if (cancelled) return;

      // 1) Kertas ditarik naik dari posisi amplop sambil membesar ke ukuran fokus.
      await pageControls.start({
        y: pullY,
        scale: pullScale,
        opacity: 1,
        transition: { duration: 1.55, ease: [0.22, 1, 0.36, 1] },
      });
      if (cancelled) return;

      // 2) Setelah kertas benar-benar keluar, lakukan zoom-out ke ukuran final.
      await pageControls.start({
        y: fitY,
        scale: fitScale,
        transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
      });
      if (cancelled) return;

      await wait(180);
      if (!cancelled) onComplete();
    };

    startTimer = window.setTimeout(() => void revealPage(), 0);
    return () => {
      cancelled = true;
      if (startTimer !== undefined) window.clearTimeout(startTimer);
    };
  }, [opening, onComplete, pageControls]);

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden"
      style={{ background: "radial-gradient(120% 90% at 50% 42%, #6a0716 0%, #4d0310 100%)" }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
    >
      <div
        ref={containerRef}
        className="absolute left-1/2 top-1/2"
        style={{
          width: SIZE,
          aspectRatio: "360 / 362",
          translate: "-50% -50%",
          perspective: 1400,
          // Sedikit lebih rendah memberi ruang gerak ke atas saat kertas ditarik.
          marginTop: "min(8svh, 56px)",
        }}
      >
        {/* Bagian dalam amplop. */}
        <div
          className="absolute"
          style={{ ...BOX, clipPath: FLAP, background: "#350309", zIndex: 1 }}
        />

        {/* Halaman doa berada di lapisan terdepan saat fase penarikan. */}
        <motion.div
          className="absolute"
          animate={pageControls}
          style={{
            left: "25%",
            width: "50%",
            top: `${PAGE_TOP * 100}%`,
            height: `${PAGE_HEIGHT * 100}%`,
            zIndex: pageAboveEnvelope ? 100 : 0,
            transformOrigin: "50% 0%",
            background: "#fff",
            border: "1px solid rgba(104, 18, 35, 0.12)",
            boxShadow: pageAboveEnvelope
              ? "0 12px 28px rgba(30, 0, 8, 0.18)"
              : "0 9px 22px rgba(30, 0, 8, 0.2)",
            willChange: opening ? "transform" : "auto",
          }}
        >
          <Image
            src="/img/opening-prayer.webp"
            alt="Halaman doa pembuka dengan basmalah dan QS. Ar-Rum ayat 21"
            fill
            priority
            sizes="100vw"
            draggable={false}
            style={{ objectFit: "fill" }}
          />
        </motion.div>

        {/* Badan amplop berada di bawah halaman ketika kertas ditarik. */}
        <div className="absolute" style={{ ...BOX, clipPath: BODY, zIndex: 20 }}>
          <Image
            src="/img/cover-envelope.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 620px) 141vw, 876px"
            style={{ objectFit: "fill" }}
          />
        </div>

        {/* Flap bergerak lebih dahulu; halaman mengambil lapisan depan setelah flap terbuka. */}
        <motion.div
          className="absolute"
          style={{ ...BOX, zIndex: 30, transformOrigin: "50% 0", transformStyle: "preserve-3d" }}
          animate={{ rotateX: opening ? -180 : 0 }}
          transition={{ duration: 1.8, ease: [0.45, 0, 0.2, 1] }}
        >
          <div className="absolute inset-0" style={{ clipPath: FLAP, backfaceVisibility: "hidden" }}>
            <Image
              src="/img/cover-envelope.webp"
              alt=""
              fill
              priority
              sizes="(max-width: 620px) 141vw, 876px"
              style={{ objectFit: "fill" }}
            />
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
          <div
            className="absolute inset-0"
            style={{ clipPath: FLAP, transform: "rotateY(180deg)", backfaceVisibility: "hidden", background: "linear-gradient(#4a0610,#3a050d)" }}
          />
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
