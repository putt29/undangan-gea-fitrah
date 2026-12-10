 "use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { invitation } from "@/lib/config";
import { useToast } from "@/components/ui/toast";
import { useWishes, WishesForm, WishesList } from "@/components/sections/Wishes";

const DESIGN_WIDTH = 360;
const DESIGN_HEIGHT = 6279;
const COUNTDOWN_TARGET = new Date(invitation.eventDateTime).getTime();
const COUNTDOWN_CENTERS = [51, 138, 229, 316] as const;

const HOME_ADDRESS_RECTS = [
  { x: 72, y: 4808, width: 216, height: 105 },
  { x: 72, y: 4927, width: 216, height: 119 },
] as const;

const ACCOUNT_CARD_RECTS = [
  { x: 80, y: 5202, width: 200, height: 132 },
  { x: 80, y: 5360, width: 200, height: 132 },
] as const;

const ACCOUNT_COPY_LABEL_RECTS = [
  { x: 90, y: 5335, width: 180, height: 22 },
  { x: 90, y: 5493, width: 180, height: 24 },
] as const;

function designRect(x: number, y: number, width: number, height: number): CSSProperties {
  return {
    position: "absolute",
    left: `${(x / DESIGN_WIDTH) * 100}%`,
    top: `${(y / DESIGN_HEIGHT) * 100}%`,
    width: `${(width / DESIGN_WIDTH) * 100}%`,
    height: `${(height / DESIGN_HEIGHT) * 100}%`,
  };
}

function splitCountdown(milliseconds: number) {
  const seconds = Math.max(0, Math.floor(milliseconds / 1000));
  return [
    Math.floor(seconds / 86400),
    Math.floor((seconds % 86400) / 3600),
    Math.floor((seconds % 3600) / 60),
    seconds % 60,
  ];
}

function CountdownNumbers() {
  const [values, setValues] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    const update = () => setValues(splitCountdown(COUNTDOWN_TARGET - Date.now()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-10" role="timer" aria-label="Hitung mundur menuju hari pernikahan">
      {COUNTDOWN_CENTERS.map((center, index) => (
        <span
          key={center}
          style={{
            ...designRect(center - 36, 2704, 72, 43),
            display: "grid",
            placeItems: "center",
            color: "#fff",
            fontSize: "8.5cqw",
            fontStyle: "italic",
            fontWeight: 500,
            lineHeight: 1,
            fontVariantNumeric: "lining-nums",
          }}
        >
          <motion.span
            key={values[index]}
            initial={{ opacity: 0.5, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {String(values[index]).padStart(2, "0")}
          </motion.span>
        </span>
      ))}
    </div>
  );
}

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.style.cssText = "position:fixed;opacity:0;pointer-events:none";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    return copied;
  }
}

export function InvitationDesign() {
  const { show, node } = useToast();
  const wishState = useWishes(show);
  const accounts = invitation.gift.accounts;
  const nameCardViewportRef = useRef<HTMLDivElement>(null);
  const [nameCardPulledOut, setNameCardPulledOut] = useState(false);

  useEffect(() => {
    const target = nameCardViewportRef.current;
    if (!target) return;

    if (typeof IntersectionObserver === "undefined") {
      setNameCardPulledOut(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNameCardPulledOut(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  async function copyAccount(number: string) {
    show((await copyText(number)) ? "Nomor rekening berhasil disalin." : "Nomor rekening gagal disalin. Silakan salin secara manual.");
  }

  async function copyHomeAddress(address: string, label: string) {
    show((await copyText(address)) ? `Alamat ${label} berhasil disalin.` : `Alamat ${label} gagal disalin. Silakan salin secara manual.`);
  }

  return (
    <>
      <div className="invitation-design relative w-full">
        <Image
          src="/img/canva-invitation.webp"
          alt="Desain undangan pernikahan Gea dan Fitrah"
          width={720}
          height={12558}
          priority
          unoptimized
          draggable={false}
          className="block h-auto w-full select-none"
        />

        <p className="sr-only">
          Undangan pernikahan {invitation.couple}. {invitation.story} {invitation.hashtags.join(" ")}
          {invitation.location.name}, {invitation.location.address}.
          {invitation.gift.note}
          {invitation.homeAddresses.map((home) => `${home.label}: ${home.address}`).join(". ")}
          {accounts.map((account) => `${account.bank}: ${account.display}, atas nama ${account.holder}`).join(". ")}
        </p>

        {/* Kartu nama mempelai ditarik naik dari balik amplop saat section masuk viewport. */}
        <div
          ref={nameCardViewportRef}
          aria-hidden="true"
          className="pointer-events-none absolute z-20 overflow-hidden"
          style={designRect(15, 895, 330, 405)}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ y: "84%" }}
            animate={{ y: nameCardPulledOut ? "0%" : "84%" }}
            transition={{ duration: 1.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/img/name-card.webp"
              alt=""
              fill
              sizes="330px"
              draggable={false}
              unoptimized
              style={{ objectFit: "contain" }}
            />
          </motion.div>
        </div>

        {/* Lapisan depan amplop menutupi bagian bawah kartu; bunganya tetap pada desain dasar. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-30"
          style={designRect(22.3, 1135.4, 318.1, 155.3)}
        >
          <Image
            src="/img/envelope-front-top.webp"
            alt=""
            fill
            sizes="318px"
            draggable={false}
            unoptimized
            style={{ objectFit: "fill" }}
          />
        </div>

        <CountdownNumbers />

        <a
          href={invitation.location.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buka Google Maps menuju ${invitation.location.name}`}
          className="absolute z-20 block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#640a0b]"
          style={designRect(101, 3334, 158, 72)}
        />

        {invitation.homeAddresses.map((home, index) => {
          const rect = HOME_ADDRESS_RECTS[index] ?? HOME_ADDRESS_RECTS[0];
          return (
            <button
              key={home.label}
              type="button"
              onClick={() => void copyHomeAddress(home.address, home.label)}
              aria-label={`Salin alamat ${home.label}`}
              title={`Salin alamat ${home.label}`}
              className="absolute z-20 block cursor-pointer rounded-lg bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#640a0b]"
              style={{ ...designRect(rect.x, rect.y, rect.width, rect.height), border: 0, padding: 0, background: "transparent" }}
            />
          );
        })}

        {accounts.map((account, index) => {
          const card = ACCOUNT_CARD_RECTS[index] ?? ACCOUNT_CARD_RECTS[0];
          const label = ACCOUNT_COPY_LABEL_RECTS[index] ?? ACCOUNT_COPY_LABEL_RECTS[0];
          return (
            <div key={account.bank} className="contents">
              <button
                type="button"
                onClick={() => void copyAccount(account.number)}
                aria-label={`Salin nomor rekening ${account.bank} atas nama ${account.holder}`}
                title={`Salin rekening ${account.bank}`}
                className="absolute z-20 block cursor-pointer rounded-xl bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#640a0b]"
                style={{ ...designRect(card.x, card.y, card.width, card.height), border: 0, padding: 0, background: "transparent" }}
              />
              <button
                type="button"
                onClick={() => void copyAccount(account.number)}
                aria-label={`Salin nomor rekening ${account.bank}`}
                className="absolute z-20 grid cursor-pointer place-items-center bg-transparent text-[#640a0b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#640a0b]"
                style={{
                  ...designRect(label.x, label.y, label.width, label.height),
                  border: 0,
                  padding: 0,
                  background: "transparent",
                  fontSize: "3.2cqw",
                  lineHeight: 1,
                  fontStyle: "italic",
                }}
              >
                Salin No. Rekening
              </button>
            </div>
          );
        })}

        <WishesForm state={wishState} />
        {node}
      </div>

      <WishesList wishes={wishState.wishes} />
    </>
  );
}
