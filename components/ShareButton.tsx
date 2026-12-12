"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { invitation } from "@/lib/config";

function buildInvitationMessage(url: string) {
  const eventDate = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: invitation.timeZone,
  }).format(new Date(invitation.eventDateTime));

  const schedule = invitation.schedule
    .map((item) => `${item.name}: ${item.time}`)
    .join("\n");

  return [
    "Bismillahirrahmanirrahim.",
    "",
    "Assalamu’alaikum warahmatullahi wabarakatuh.",
    "",
    "Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir serta memberikan doa restu pada acara pernikahan kami:",
    "",
    `${invitation.bride} & ${invitation.groom}`,
    "",
    `Hari/Tanggal: ${eventDate}`,
    schedule,
    `Tempat: ${invitation.location.name}`,
    invitation.location.address,
    "",
    "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan turut mendoakan keberkahan bagi pernikahan kami.",
    "",
    "Semoga Allah SWT senantiasa melimpahkan rahmat dan keberkahan, serta menjadikan ikatan pernikahan ini keluarga yang sakinah, mawaddah, dan rahmah. Aamiin ya Rabbal ‘alamin.",
    "",
    "بَارَكَ اللَّهُ لَكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ.",
    "",
    "Informasi lengkap mengenai acara dapat dilihat melalui tautan undangan berikut:",
    url,
    "",
    "Jazakumullahu khairan katsiran atas perhatian, doa, dan restunya.",
    "",
    "Wassalamu’alaikum warahmatullahi wabarakatuh.",
    "",
    "Dengan penuh rasa syukur,",
    "Gea & Fitrah",
  ].join("\n");
}

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    return copied;
  }
}

export function ShareButton() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");

  function showShareOptions() {
    const url = window.location.origin;
    setMessage(buildInvitationMessage(url));
    setCopied(false);
    setOpen(true);
  }

  async function copyInvitation() {
    const ok = await copyText(message);
    setCopied(ok);
  }

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

  return (
    <>
      <motion.button
        type="button"
        onClick={showShareOptions}
        aria-label="Bagikan undangan"
        title="Bagikan undangan"
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9 }}
        className="fixed z-40 grid h-12 w-12 place-items-center rounded-full border-2 border-[#ffe8f2] bg-[#640a0b] text-[#ffe8f2] shadow-lg"
        style={{
          top: "max(1rem, env(safe-area-inset-top))",
          right: "max(4.5rem, calc((100vw - 430px) / 2 + 4.5rem))",
        }}
      >
        <svg aria-hidden viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8.6 13.5 6.8 4" />
          <path d="m15.4 6.5-6.8 4" />
        </svg>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end justify-center bg-black/45 p-3 sm:items-center sm:p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="share-invitation-title"
              className="flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-[#f4cbd8] bg-[#fffafc] text-[#4a1520] shadow-2xl"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#f1d5de] px-5 py-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#9a6372]">Bagikan hari bahagia</p>
                  <h2 id="share-invitation-title" className="mt-1 text-xl font-semibold">
                    Undangan Gea & Fitrah
                  </h2>
                  <p className="mt-1 text-sm text-[#79505b]">Pesan undangan siap dikirim melalui WhatsApp.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f8e8ee] text-[#640a0b]"
                >
                  <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="m18 6-12 12M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
                <img
                  src="/img/share-name-card.webp"
                  alt="Kartu nama Gea, putri dari Bapak Gunawan dan Ibu Rosalina, serta Fitrah, putra dari almarhum Bapak Pendi dan Ibu Yanih"
                  className="mx-auto mb-4 block max-h-52 w-auto max-w-full object-contain"
                  loading="eager"
                  decoding="async"
                />
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#9a6372]">Pratinjau pesan WhatsApp</p>
                <pre dir="auto" className="whitespace-pre-wrap break-words rounded-2xl bg-[#fbeaf0] p-4 text-left font-[inherit] text-sm leading-relaxed text-[#4a1520]">
                  {message}
                </pre>
              </div>

              <div className="grid shrink-0 gap-2 border-t border-[#f1d5de] p-5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#168a4a] px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition active:scale-[0.98]"
                >
                  <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M20.52 3.48A11.8 11.8 0 0 0 12.1 0C5.55 0 .22 5.32.22 11.87c0 2.09.55 4.13 1.59 5.93L.1 24l6.36-1.67a11.9 11.9 0 0 0 5.64 1.44h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.24-6.15-3.47-8.41ZM12.1 21.75h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.77.99 1.01-3.67-.23-.38a9.85 9.85 0 0 1-1.51-5.23c0-5.46 4.45-9.91 9.92-9.91a9.84 9.84 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.91-9.93 9.91Zm5.45-7.42c-.3-.15-1.78-.88-2.05-.98-.27-.1-.47-.15-.67.15-.2.3-.77.98-.94 1.18-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.78-.73 2.03-1.44.25-.71.25-1.32.17-1.44-.07-.12-.27-.2-.57-.35Z" />
                  </svg>
                  Bagikan via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => void copyInvitation()}
                  className="min-h-11 rounded-full border border-[#d9a9b8] bg-white px-5 py-2.5 text-sm font-semibold text-[#640a0b] transition active:scale-[0.98]"
                >
                  {copied ? "Teks undangan berhasil disalin" : "Salin kata-kata & link"}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="min-h-9 rounded-full px-5 py-2 text-sm text-[#79505b]"
                >
                  Tutup
                </button>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
