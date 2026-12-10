"use client";

import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";
import { cq } from "@/components/ui/stage";

type Wish = { id: string; name: string; message: string; created_at: string };
const COLS = "id,name,message,created_at";

export type WishesState = {
  wishes: Wish[];
  name: string;
  setName: (value: string) => void;
  message: string;
  setMessage: (value: string) => void;
  invalid: { name: boolean; message: boolean };
  sending: boolean;
  submit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
};

// Koordinat mengikuti hasil ekspor SVG Canva, berukuran 360 x 6279.
const fieldRect = (x: number, y: number, width: number, height: number): CSSProperties => ({
  position: "absolute",
  left: `${(x / 360) * 100}%`,
  top: `${(y / 6279) * 100}%`,
  width: `${(width / 360) * 100}%`,
  height: `${(height / 6279) * 100}%`,
});

const fieldStyle: CSSProperties = {
  display: "block",
  width: "100%",
  height: "100%",
  background: "transparent",
  border: 0,
  outline: 0,
  color: "#640a0b",
  caretColor: "#640a0b",
  fontFamily: "inherit",
  fontSize: "max(16px, 4.4cqw)",
  lineHeight: 1.25,
  resize: "none",
};

export function useWishes(show: (message: string) => void): WishesState {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState({ name: false, message: false });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    let alive = true;
    supabase.from("wishes").select(COLS).order("created_at", { ascending: false }).limit(50)
      .then(({ data }) => { if (alive && data) setWishes(data as Wish[]); });
    return () => { alive = false; };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    const nextInvalid = { name: !cleanName, message: !cleanMessage };
    setInvalid(nextInvalid);

    if (nextInvalid.name || nextInvalid.message) {
      show(nextInvalid.name && nextInvalid.message ? "Nama dan ucapan wajib diisi." : nextInvalid.name ? "Nama wajib diisi." : "Ucapan wajib diisi.");
      return;
    }

    if (!supabase) {
      show("Fitur ucapan belum aktif. Hubungi pengundang.");
      return;
    }

    setSending(true);
    try {
      const { data, error } = await supabase.from("wishes").insert({ name: cleanName, message: cleanMessage }).select(COLS).single();
      if (error || !data) {
        show("Ucapan gagal dikirim. Coba lagi.");
        return;
      }
      setWishes((current) => [data as Wish, ...current]);
      setName("");
      setMessage("");
      setInvalid({ name: false, message: false });
      show("Terima kasih, ucapanmu terkirim.");
    } catch {
      show("Ucapan gagal dikirim. Periksa koneksi lalu coba lagi.");
    } finally {
      setSending(false);
    }
  }

  return { wishes, name, setName, message, setMessage, invalid, sending, submit };
}

export function WishesForm({ state }: { state: WishesState }) {
  const invalidStyle = (bad: boolean): CSSProperties => ({
    boxShadow: bad ? "0 0 0 2px rgba(224, 71, 91, 0.8)" : undefined,
    borderRadius: cq(5),
  });

  return (
    <div className="pointer-events-none absolute inset-0 z-30" aria-label="Formulir ucapan">
      <form onSubmit={state.submit} noValidate className="absolute inset-0 pointer-events-none">
        <div className="pointer-events-auto" style={{ ...fieldRect(59, 5845, 242, 42), ...invalidStyle(state.invalid.name) }}>
          <input
            aria-label="Nama"
            autoComplete="name"
            value={state.name}
            maxLength={60}
            required
            onChange={(event) => state.setName(event.target.value)}
            aria-invalid={state.invalid.name}
            style={{ ...fieldStyle, padding: `0 ${cq(10)}` }}
          />
        </div>
        <div className="pointer-events-auto" style={{ ...fieldRect(59, 5919, 242, 60), ...invalidStyle(state.invalid.message) }}>
          <textarea
            aria-label="Ucapan"
            value={state.message}
            maxLength={300}
            required
            onChange={(event) => state.setMessage(event.target.value)}
            aria-invalid={state.invalid.message}
            style={{ ...fieldStyle, padding: `${cq(8)} ${cq(10)}` }}
          />
        </div>
        <button
          type="submit"
          disabled={state.sending}
          aria-label="Kirim ucapan"
          className="pointer-events-auto block active:opacity-80 disabled:cursor-wait"
          style={{ ...fieldRect(59, 6004, 242, 39), border: 0, borderRadius: cq(5), background: "transparent", color: "transparent" }}
        />
      </form>
    </div>
  );
}

export function WishesList({ wishes }: { wishes: Wish[] }) {
  return (
    <section className="flow" aria-label="Ucapan dari teman dan kerabat" style={{ background: "#fff" }}>
      <div style={{ padding: `${cq(6)} ${cq(30)} ${cq(44)}`, color: "#640a0b" }}>
        <h3 style={{ fontStyle: "italic", fontSize: cq(19) }}>Ucapan dari teman dan kerabat ({wishes.length})</h3>
        {wishes.length === 0 ? (
          <p style={{ fontSize: cq(13), marginTop: cq(6) }}>Belum ada ucapan. Jadilah yang pertama menuliskannya.</p>
        ) : (
          <ul className="overflow-y-auto" style={{ maxHeight: cq(300), marginTop: cq(10), display: "grid", gap: cq(8) }}>
            {wishes.map((wish) => (
              <li key={wish.id} style={{ background: "#ffe8f2", borderRadius: cq(10), padding: `${cq(8)} ${cq(12)}`, fontSize: cq(13.5), lineHeight: 1.35 }}>
                <b className="block break-words" style={{ fontWeight: 600 }}>{wish.name}</b>
                <span className="block whitespace-pre-line break-words" style={{ color: "#4a1520" }}>{wish.message}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
