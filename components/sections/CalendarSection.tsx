"use client";

import { eventDateText } from "@/lib/date";
import { R } from "@/lib/layout";
import { L, Stage } from "@/components/ui/stage";

/** Kalender memakai gambar asli dari desain Canva (Desember 2026, tanggal 24 dilingkari). */
export function CalendarSection() {
  return (
    <Stage y0={1747} h={430} bg="#fff" label="Kalender">
      <L it={R.p37} fade alt={`Kalender Desember 2026, hari pernikahan ${eventDateText()}`} />
    </Stage>
  );
}
