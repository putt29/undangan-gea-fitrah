"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { invitation } from "@/lib/config";
import { V } from "@/lib/layout";
import { Box, L, Stage, cq } from "@/components/ui/stage";

const target = new Date(invitation.eventDateTime).getTime();
const LABELS = ["Day", "Hour", "Minute", "Second"];
const CENTERS = [63, 141, 219, 297];

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
}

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
    <Stage y0={1457} h={290} bg={`linear-gradient(#640a0b 0 ${((239 / 290) * 100).toFixed(2)}%, #fff 0)`} label="Hitung mundur">
      <p className="sr-only">Menuju hari pernikahan: {values[0]} hari {values[1]} jam {values[2]} menit {values[3]} detik.</p>
      <L it={V.cdTitle} />
      <L it={V.cdFooter} />
      <L it={V.cdLace} />
      {LABELS.map((label, i) => (
        <div key={label} aria-hidden>
          <Box x={CENTERS[i] - 39} y={1545} w={78} h={41} style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
            <motion.span
              key={values[i]}
              initial={{ opacity: 0.5, y: -3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{ fontStyle: "italic", fontWeight: 400, fontSize: cq(33), lineHeight: 1, fontVariantNumeric: "lining-nums" }}
            >
              {String(values[i]).padStart(2, "0")}
            </motion.span>
          </Box>
          <Box x={CENTERS[i] - 39} y={1600} w={78} h={17} style={{ textAlign: "center", color: "#fff", fontWeight: 400, fontSize: cq(15.5), lineHeight: 1 }}>
            {label}
          </Box>
        </div>
      ))}
    </Stage>
  );
}
