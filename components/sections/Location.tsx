"use client";

import { invitation } from "@/lib/config";
import { R, V } from "@/lib/layout";
import { Box, L, Stage } from "@/components/ui/stage";

export function Location() {
  const { name, address, mapsUrl } = invitation.location;
  const g = V.gmaps;
  return (
    <Stage y0={2897} h={738} bg="#fff" label="Lokasi acara">
      <L it={R.p40} sway={1} />
      <L it={R.p41} sway={1} />
      <L it={V.lokasi} fade alt={`Lokasi acara: ${name}, ${address}`} />
      <L it={V.gmaps} />
      <Box x={g.x + 4} y={g.y + 4} w={g.w - 8} h={g.h - 8}>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buka petunjuk arah ke ${name} di Google Maps`}
          className="block h-full w-full rounded-[18%] transition-transform active:scale-95"
        />
      </Box>
    </Stage>
  );
}
