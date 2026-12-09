import { invitation } from "./config";

const pad = (n: number) => String(n).padStart(2, "0");

export function eventParts() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: invitation.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(invitation.eventDateTime));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { y: get("year"), m: get("month"), d: get("day") };
}

export function eventDateText() {
  const { y, m, d } = eventParts();
  return `${pad(d)} - ${pad(m)} - ${y}`;
}

export function eventTimeText() {
  const f = (iso: string) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: invitation.timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .format(new Date(iso))
      .replace(":", ".");
  return `${f(invitation.eventDateTime)} – ${f(invitation.eventEndTime)} ${invitation.timeZoneLabel}`;
}

export function monthGrid() {
  const { y, m, d } = eventParts();
  const first = new Date(Date.UTC(y, m - 1, 1));
  return {
    year: y,
    day: d,
    month: first.toLocaleString("en-US", { month: "long", timeZone: "UTC" }),
    offset: first.getUTCDay(),
    total: new Date(Date.UTC(y, m, 0)).getUTCDate(),
  };
}
