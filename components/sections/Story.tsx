"use client";

import Image from "next/image";
import { invitation } from "@/lib/config";
import { R, V } from "@/lib/layout";
import { L, Stage, place, useStage } from "@/components/ui/stage";

/** Foto pasangan dipotong mengikuti lubang oval pada bingkai renda. */
function Photo() {
  const { y0, h: H } = useStage();
  const ov = { x: 109, y: 2284, w: 154, h: 219 };
  const p = R.p39;
  return (
    <div className="layer" style={{ ...place(y0, H, ov.x, ov.y, ov.w, ov.h), zIndex: p.z, clipPath: "ellipse(50% 50% at 50% 50%)" }}>
      <div
        className="absolute"
        style={{ left: `${((p.x - ov.x) / ov.w) * 100}%`, top: `${((p.y - ov.y) / ov.h) * 100}%`, width: `${(p.w / ov.w) * 100}%`, height: `${(p.h / ov.h) * 100}%` }}
      >
        <Image src={p.src} alt="Ilustrasi Gea dan Fitrah" fill sizes="200px" style={{ objectFit: "cover" }} />
      </div>
    </div>
  );
}

export function Story() {
  return (
    <Stage y0={2177} h={720} bg="#640a0b" label="Our Story">
      <p className="sr-only">Our Story. {invitation.story} {invitation.hashtag}</p>
      <L it={V.ourStory} fade />
      <L it={V.pearlsRight} fade />
      <L it={R.p38} fade />
      <L it={V.laceOval} fade />
      <Photo />
      <L it={V.storyText} fade />
      <L it={V.hashtagWhite} fade />
    </Stage>
  );
}
