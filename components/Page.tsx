"use client";

import { invitation } from "@/lib/config";
import { eventDateText } from "@/lib/date";
import { LAYERS, NAMED, PAGE_H, RECTS } from "@/lib/layout";
import { useWishes } from "@/lib/wishes";
import { L, RectLayer, Stage } from "@/components/ui/stage";
import { Actions } from "./page/Actions";
import { Countdown } from "./page/Countdown";
import { NameCard } from "./page/NameCard";
import { WishForm } from "./page/WishForm";
import { WishList } from "./page/WishList";

// Elemen desain yang punya fungsi (tautan, salin, formulir) tetap digambar sebagai lapisan biasa.
const FIXED = ["gmaps", "addr1", "addr2", "card1", "card2", "formCard"];

/** Seluruh halaman undangan: satu kanvas desain Canva (lebar 360) dengan semua lapisan pada urutan aslinya. */
export function Page() {
  const { list, add } = useWishes();
  const { verse, bride, groom, parents, schedule, location, story, gift, addresses, hashtags } = invitation;
  return (
    <>
      <Stage y0={0} h={PAGE_H} bg="#fff" label="Undangan pernikahan">
        <div className="sr-only">
          <p>{verse.arabic} “{verse.text}” {verse.source}</p>
          <h1>{bride} dan {groom}</h1>
          <p>{bride}, putri dari {parents.bride}. {groom}, putra dari {parents.groom}.</p>
          <p>Save the Date. {eventDateText()}. {schedule.map((s) => `${s.name} ${s.time}`).join(". ")}.</p>
          <p>Lokasi: {location.name}, {location.address}.</p>
          <p>Our Story. {story} {hashtags.join(" ")}</p>
          <p>Wedding Gift. {gift.note} {gift.accounts.map((a) => `${a.bank} ${a.display} a.n. ${a.holder}.`).join(" ")}</p>
          <p>Alamat. {addresses.map((a) => `${a.owner}: ${a.text}.`).join(" ")}</p>
          <p>Ucapan. Kepada Gea dan Fitrah.</p>
        </div>
        {RECTS.map((r, i) => <RectLayer key={i} {...r} />)}
        {LAYERS.map((it, i) => <L key={i} it={it} />)}
        {FIXED.map((k) => <L key={k} it={NAMED[k]} fade={k !== "formCard"} />)}
        <NameCard />
        <Countdown />
        <Actions />
        <WishForm onAdded={add} />
      </Stage>
      <WishList wishes={list} />
    </>
  );
}
