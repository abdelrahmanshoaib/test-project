"use client";

import { useEffect, useRef } from "react";

export default function ViewTracker({ slug }: { slug: string }) {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    fetch(`/api/apps/${slug}/view`, { method: "POST" }).catch(() => {
      // silent: analytics must never block the app experience
    });
  }, [slug]);

  return null;
}
