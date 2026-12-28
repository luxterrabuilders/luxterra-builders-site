"use client";

// app/components/AttributionCapture.js
//
// Records where a visitor came from, on every page.
//
// Mounted once in the layout. It renders nothing and has no effect on layout
// or paint - the whole job is one localStorage write on the first page of a
// visit, so that a lead who arrives from ChatGPT, reads three service pages
// and then fills in the form still reports ChatGPT rather than "/quote".
//
// usePathname is here so the capture re-runs on client-side navigation. It
// almost always no-ops on those, which is the point: the first touch is the
// one we keep.

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution } from "../lib/attribution";

export default function AttributionCapture() {
  const pathname = usePathname();

  useEffect(() => {
    captureAttribution();
  }, [pathname]);

  return null;
}
