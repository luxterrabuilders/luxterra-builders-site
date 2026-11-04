"use client";

// app/components/CallTracking.js
//
// One delegated listener for every tel: link on the site.
//
// Only two of roughly thirty-seven phone links were firing click_to_call - the
// one inside the lead form and the one in the mobile action bar. Every other
// phone number (navbar drawer, footer, each service page CTA, the project
// pages, the contact page) was untracked, so phone intent was badly
// undercounted. Rewriting seventeen files was the alternative; this catches
// all of them, including any added later, and cannot break a page's markup.
//
// It sends no personal data - the page path and where on the page the link
// sat, nothing about the visitor.

import { useEffect } from "react";

export default function CallTracking() {
  useEffect(() => {
    function onClick(event) {
      const link = event.target.closest?.('a[href^="tel:"]');
      if (!link) return;
      if (typeof window.gtag !== "function") return;

      // The form and the mobile bar already fire their own, more specific
      // event; skip them so a single tap is never counted twice.
      if (link.dataset.callTracked === "self") return;

      window.gtag("event", "click_to_call", {
        source_page: window.location.pathname,
        link_position: link.dataset.callPosition || "page",
      });
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
