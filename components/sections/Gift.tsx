"use client";

import { invitation } from "@/lib/config";
import { CHIP, R, V } from "@/lib/layout";
import { Box, L, Stage, cq } from "@/components/ui/stage";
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

export function Gift() {
  const { note, accounts } = invitation.gift;
  const acc = accounts[0]; // satu kartu rekening, sesuai desain
  const { show, node } = useToast();

  return (
    <>
      <Stage y0={3635} h={669} bg="#fff" label="Wedding Gift">
        <p className="sr-only">Wedding Gift. {note} {acc ? `${acc.bank} ${acc.display} a.n. ${acc.holder}` : ""}</p>
        <L it={V.weddingGift} fade />
        <L it={R.p44} />
        <L it={R.p45} />
        <L it={R.p46} />
        <L it={V.giftNote} />
        <L it={R.p47} />
        <L it={{ ...R.p48, x: R.p48.x - 3, w: R.p48.w + 3 }} />
        <L it={R.p49} />
        <L it={{ ...R.p50, x: R.p50.x - 3, w: R.p50.w + 3 }} />
        {acc && (
          <>
            <L it={V.bsiShape} />
            <L it={{ src: "/img/chip.webp", ...CHIP, z: R.p42.z }} />
            <L it={R.p43} alt={`Bank ${acc.bank}`} />
            <L it={V.bsiText} />
            <Box x={133} y={4204} w={120} h={24}>
              <button
                type="button"
                onClick={async () => show((await copyText(acc.number)) ? "Nomor rekening disalin" : "Gagal menyalin, salin manual ya")}
                className="h-full w-full rounded-full border border-[#640a0b] text-[#640a0b] transition-transform active:scale-95"
                style={{ fontSize: cq(10.5), fontWeight: 500, background: "#fff" }}
              >
                Salin nomor rekening
              </button>
            </Box>
          </>
        )}
      </Stage>
      {node}
    </>
  );
}
