"use client";

import { invitation } from "@/lib/config";
import { R, V } from "@/lib/layout";
import { L, Stage } from "@/components/ui/stage";

export function Opening() {
  const { verse } = invitation;
  return (
    <Stage y0={0} h={720} bg="#fff" label="Pembukaan">
      <p className="sr-only">{verse.arabic} “{verse.text}” {verse.source}</p>
      <L it={R.p26} />
      <L it={R.p27} />
      <L it={R.p28} sway={1.2} />
      <L it={R.p29} sway={1.2} />
      <L it={R.p30} />
      <L it={V.basmalah} fade />
      <L it={V.verse} fade />
      <L it={V.verseSource} fade />
      <L it={V.swirl} fade />
      <L it={R.p31} />
      <L it={V.frameGFText} />
    </Stage>
  );
}
