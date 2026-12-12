"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "./supabase";

export type Wish = { id: string; name: string; message: string; created_at: string };
export const WISH_COLS = "id,name,message,created_at";

export function useWishes() {
  const [list, setList] = useState<Wish[]>([]);

  useEffect(() => {
    if (!supabase) return;
    let alive = true;
    supabase.from("wishes").select(WISH_COLS).order("created_at", { ascending: false }).limit(50)
      .then(({ data }) => { if (alive && data) setList(data as Wish[]); });
    return () => { alive = false; };
  }, []);

  const add = useCallback((w: Wish) => setList((l) => [w, ...l]), []);
  return { list, add };
}
