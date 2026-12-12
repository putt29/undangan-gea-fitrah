"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { invitation } from "@/lib/config";
import { Box, cq } from "@/components/ui/stage";

const target = new Date(invitation.eventDateTime).getTime();
const CENTERS = [49.5, 136, 223, 311]; // pusat label pada desain: Day, Hour, Minute, Second
const DIGITS_Y = 2707; // tepat di atas deretan label

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
}

/** Angka hitung mundur (hidup). Judul, label, dan ornamen berasal dari desain. */
export function Countdown() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const d = target - Date.now();
      setLeft(d);
      if (d <= 0) clearInterval(id); // berhenti saat waktu acara terlewati
    };
    const id = setInterval(tick, 1000);
    const first = setTimeout(tick, 0);
    return () => {
      clearInterval(id);
      clearTimeout(first);
    };
  }, []);

  const values = split(left ?? 0);

  return (
    <>
      <p className="sr-only">Menuju hari pernikahan: {values[0]} hari {values[1]} jam {values[2]} menit {values[3]} detik.</p>
      {CENTERS.map((cx, i) => (
        <Box key={cx} x={cx - 39} y={DIGITS_Y} w={78} h={41} style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
          <motion.span
            key={values[i]}
            aria-hidden
            initial={{ opacity: 0.5, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ fontStyle: "italic", fontWeight: 400, fontSize: cq(33), lineHeight: 1, fontVariantNumeric: "lining-nums" }}
          >
            {String(values[i]).padStart(2, "0")}
          </motion.span>
        </Box>
      ))}
    </>
  );
}
