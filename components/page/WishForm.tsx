"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { NAMED } from "@/lib/layout";
import { supabase } from "@/lib/supabase";
import { WISH_COLS, type Wish } from "@/lib/wishes";
import { Box, cq } from "@/components/ui/stage";
import { useToast } from "@/components/ui/toast";

// Posisi kolom relatif terhadap kartu formulir pada desain (kiri-atas kartu = 0,0).
const OFF = { name: [39, 86, 242, 41], msg: [39, 159, 242, 67], btn: [39, 248, 242, 29], note: [20, 293, 280, 40] } as const;
const field: CSSProperties = { width: "100%", height: "100%", background: "transparent", border: 0, outline: 0, color: "#3a0d14", fontFamily: "inherit", fontSize: "max(16px, 4.4cqw)", resize: "none" };

export function WishForm({ onAdded }: { onAdded: (w: Wish) => void }) {
  const card = NAMED.formCard;
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState({ name: false, message: false });
  const [notice, setNotice] = useState("");
  const [sending, setSending] = useState(false);
  const { show, node } = useToast();

  const rel = (o: readonly number[]): CSSProperties => ({
    position: "absolute", left: `${(o[0] / card.w) * 100}%`, top: `${(o[1] / card.h) * 100}%`, width: `${(o[2] / card.w) * 100}%`, height: `${(o[3] / card.h) * 100}%`,
  });
  const ring = (bad: boolean): CSSProperties => ({ borderRadius: cq(6), boxShadow: bad ? "0 0 0 2px #e0475b" : undefined });

  async function submit(e: FormEvent) {
    e.preventDefault();
    const n = name.trim();
    const m = message.trim();
    setInvalid({ name: !n, message: !m });
    if (!n || !m) return setNotice(!n && !m ? "Nama dan ucapan wajib diisi." : !n ? "Nama wajib diisi." : "Ucapan wajib diisi.");
    setNotice("");
    if (!supabase) return show("Fitur ucapan belum aktif. Hubungi pengundang.");
    setSending(true);
    const { data, error } = await supabase.from("wishes").insert({ name: n, message: m }).select(WISH_COLS).single();
    setSending(false);
    if (error || !data) return show("Ucapan gagal dikirim. Coba lagi.");
    onAdded(data as Wish);
    setName("");
    setMessage("");
    show("Terima kasih, ucapanmu terkirim.");
  }

  return (
    <>
      <Box x={card.x} y={card.y} w={card.w} h={card.h}>
        <form onSubmit={submit} noValidate className="relative h-full w-full">
          <div className="fld" style={{ ...rel(OFF.name), ...ring(invalid.name) }}>
            <input aria-label="Nama" value={name} maxLength={60} autoComplete="name" onChange={(e) => setName(e.target.value)} aria-invalid={invalid.name} style={{ ...field, padding: `0 ${cq(10)}` }} />
          </div>
          <div className="fld" style={{ ...rel(OFF.msg), ...ring(invalid.message) }}>
            <textarea aria-label="Ucapan" value={message} maxLength={300} onChange={(e) => setMessage(e.target.value)} aria-invalid={invalid.message} style={{ ...field, padding: `${cq(8)} ${cq(10)}` }} />
          </div>
          <button
            type="submit"
            disabled={sending}
            aria-label="Kirim"
            className="active:opacity-80"
            style={{ ...rel(OFF.btn), border: 0, borderRadius: cq(4), background: sending ? "#640a0b" : "transparent", color: "#fff", fontStyle: "italic", fontSize: cq(15) }}
          >
            {sending ? "Mengirim…" : ""}
          </button>
          <p role="status" aria-live="polite" style={{ ...rel(OFF.note), display: "grid", placeItems: "center", textAlign: "center", color: "#ffd6e4", fontSize: cq(12.5), lineHeight: 1.2 }}>
            {notice}
          </p>
        </form>
      </Box>
      {node}
    </>
  );
}
