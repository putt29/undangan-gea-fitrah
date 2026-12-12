"use client";

import type { Wish } from "@/lib/wishes";
import { cq } from "@/components/ui/stage";

export function WishList({ wishes }: { wishes: Wish[] }) {
  return (
    <section className="flow" aria-label="Ucapan dari kerabat" style={{ background: "#fff" }}>
      <div style={{ padding: `${cq(6)} ${cq(30)} ${cq(44)}`, color: "#640a0b" }}>
        <h3 style={{ fontStyle: "italic", fontSize: cq(19) }}>Ucapan dari kerabat ({wishes.length})</h3>
        {wishes.length === 0 ? (
          <p style={{ fontSize: cq(13), marginTop: cq(6) }}>Belum ada ucapan. Jadilah yang pertama menuliskannya.</p>
        ) : (
          <ul className="overflow-y-auto" style={{ maxHeight: cq(300), marginTop: cq(10), display: "grid", gap: cq(8) }}>
            {wishes.map((w) => (
              <li key={w.id} style={{ background: "#ffe8f2", borderRadius: cq(10), padding: `${cq(8)} ${cq(12)}`, fontSize: cq(13.5), lineHeight: 1.35 }}>
                <b className="block break-words" style={{ fontWeight: 600 }}>{w.name}</b>
                <span className="block whitespace-pre-line break-words" style={{ color: "#4a1520" }}>{w.message}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
