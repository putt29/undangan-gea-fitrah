"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useState, type CSSProperties } from "react";
import { invitation } from "@/lib/config";
import { useToast } from "@/components/ui/toast";
import { useWishes, WishesForm, WishesList } from "@/components/sections/Wishes";

const DESIGN_WIDTH = 360;
const DESIGN_HEIGHT = 5751;
const COUNTDOWN_TARGET = new Date(invitation.eventDateTime).getTime();
const COUNTDOWN_CENTERS = [63, 141, 219, 297];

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
            ...designRect(center - 39, 1545, 78, 41),
            display: "grid",
            placeItems: "center",
            color: "#fff",
            fontSize: "9.167cqw",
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

  async function copyAccount(number: string) {
    show((await copyText(number)) ? "Nomor rekening berhasil disalin." : "Nomor rekening gagal disalin. Silakan salin secara manual.");
  }

  async function copyAddress(label: string, address: string) {
    show((await copyText(address)) ? `Alamat ${label} berhasil disalin.` : `Alamat ${label} gagal disalin. Silakan salin secara manual.`);
  }

  return (
    <>
      <div className="invitation-design relative w-full">
        <Image
          src="/img/canva-invitation.webp"
          alt="Desain undangan pernikahan Gea dan Fitrah"
          width={720}
          height={11502}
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

        <CountdownNumbers />

        <a
          href={invitation.location.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buka Google Maps menuju ${invitation.location.name}`}
          className="absolute z-20 block rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#640a0b]"
          style={designRect(96, 3524, 168, 86)}
        />

        {invitation.homeAddresses.map((home, index) => (
          <button
            key={home.label}
            type="button"
            onClick={() => void copyAddress(home.label, home.address)}
            aria-label={`Salin alamat ${home.label}`}
            title={`Klik untuk menyalin alamat ${home.label}`}
            className="absolute z-20 block cursor-pointer rounded-md bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#640a0b]"
            style={{
              ...designRect(58, index === 0 ? 4300 : 4440, 244, index === 0 ? 64 : 108),
              border: 0,
              padding: 0,
              background: "transparent",
            }}
          />
        ))}

        {accounts.map((account, index) => (
          <button
            key={account.bank}
            type="button"
            onClick={() => void copyAccount(account.number)}
            aria-label={`Salin nomor rekening ${account.bank} atas nama ${account.holder}`}
            title={`Salin rekening ${account.bank}`}
            className="absolute z-20 block cursor-pointer rounded-xl bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#640a0b]"
            style={{ ...designRect(100, index === 0 ? 4712 : 4865, 160, 50), border: 0, padding: 0, background: "transparent" }}
          />
        ))}

        {accounts.map((account, index) => (
          <button
            key={`${account.bank}-copy-label`}
            type="button"
            onClick={() => void copyAccount(account.number)}
            aria-label={`Salin nomor rekening ${account.bank}`}
            className="absolute z-20 grid cursor-pointer place-items-center rounded-md bg-transparent font-semibold italic text-[#640a0b] underline decoration-[#640a0b]/50 underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#640a0b]"
            style={{
              ...designRect(88, index === 0 ? 4788 : 4952, 184, 24),
              border: 0,
              padding: 0,
              background: "transparent",
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: "3.1cqw",
              lineHeight: 1,
            }}
          >
            Salin No. Rekening
          </button>
        ))}

        <WishesForm state={wishState} />
        {node}
      </div>

      <WishesList wishes={wishState.wishes} />
    </>
  );
}
