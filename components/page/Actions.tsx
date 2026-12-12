"use client";

import { useState } from "react";
import { invitation } from "@/lib/config";
import { NAMED } from "@/lib/layout";
import { Box, cq } from "@/components/ui/stage";
import { useToast } from "@/components/ui/toast";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

/** Tautan Google Maps, salin alamat saat teks diketuk, dan tulisan "Salin no. rekening" di bawah tiap kartu. */
export function Actions() {
  const { name, address, mapsUrl } = invitation.location;
  const { accounts } = invitation.gift;
  const { addresses } = invitation;
  const { show, node } = useToast();
  const [flash, setFlash] = useState<string | null>(null);

  async function copy(id: string, text: string, okMsg: string) {
    show((await copyText(text)) ? okMsg : "Gagal menyalin, salin manual ya");
    setFlash(id);
    setTimeout(() => setFlash(null), 700);
  }

  const g = NAMED.gmaps;
  const addrLayers = [NAMED.addr1, NAMED.addr2];
  const cards = [NAMED.card1, NAMED.card2];

  return (
    <>
      <Box x={g.x + 4} y={g.y + 4} w={g.w - 8} h={g.h - 8}>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buka petunjuk arah ke ${name} di Google Maps. ${address}`}
          className="block h-full w-full rounded-[18%] transition-transform active:scale-95"
        />
      </Box>

      {addresses.map((a, i) => {
        const l = addrLayers[i];
        const id = `addr${i}`;
        return (
          <Box key={id} x={l.x} y={l.y} w={l.w} h={l.h}>
            <button
              type="button"
              aria-label={`Salin alamat ${a.owner}`}
              title="Ketuk untuk menyalin alamat"
              onClick={() => copy(id, a.text, "Alamat disalin")}
              className="h-full w-full rounded-lg transition-colors duration-500"
              style={{ background: flash === id ? "rgba(100,10,11,0.14)" : "transparent" }}
            />
          </Box>
        );
      })}

      {accounts.map((a, i) => {
        const c = cards[i];
        const id = `acc${i}`;
        return (
          <Box key={id} x={c.x + c.w / 2 - 70} y={c.y + c.h - 3} w={140} h={18}>
            <button
              type="button"
              onClick={() => copy(id, a.number, "Nomor rekening disalin")}
              className="h-full w-full underline underline-offset-4 transition-opacity active:opacity-60"
              style={{ color: "#640a0b", fontStyle: "italic", fontWeight: 500, fontSize: cq(12.5), lineHeight: 1 }}
            >
              Salin no. rekening
            </button>
          </Box>
        );
      })}
      {node}
    </>
  );
}
