"use client";

import { useEffect } from "react";
import { siteConfig } from "@/config/site";
import {
  hitUrl,
  isValidConfig,
  OPT_OUT_PARAM,
  OPT_OUT_STORAGE_KEY,
  parseOptOut,
  SESSION_STORAGE_KEY,
  shouldCount,
} from "@/lib/view-counter";

/** Records one hit per browser session; renders nothing. See src/lib/view-counter.ts. */
export default function ViewCounter() {
  useEffect(() => {
    const config = siteConfig.viewCounter;
    if (!isValidConfig(config)) return;

    try {
      const requested = parseOptOut(window.location.search);
      if (requested !== null) {
        if (requested) localStorage.setItem(OPT_OUT_STORAGE_KEY, "1");
        else localStorage.removeItem(OPT_OUT_STORAGE_KEY);
        const url = new URL(window.location.href);
        url.searchParams.delete(OPT_OUT_PARAM);
        window.history.replaceState(window.history.state, "", url);
      }

      const count = shouldCount({
        hostname: window.location.hostname,
        productionHostname: new URL(siteConfig.url).hostname,
        isAutomated: navigator.webdriver === true,
        optedOut: localStorage.getItem(OPT_OUT_STORAGE_KEY) === "1",
        alreadyCounted: sessionStorage.getItem(SESSION_STORAGE_KEY) === "1",
      });
      if (!count) return;

      sessionStorage.setItem(SESSION_STORAGE_KEY, "1");
      fetch(hitUrl(config), {
        cache: "no-store",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        keepalive: true,
      }).catch(() => sessionStorage.removeItem(SESSION_STORAGE_KEY));
    } catch {
      // Storage can throw in privacy modes; counting is best-effort.
    }
  }, []);

  return null;
}
