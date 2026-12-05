/**
 * Hidden page-view counter backed by Abacus (https://abacus.jasoncameron.dev), a free
 * hit-counter API with CORS. Nothing is rendered; one hit is sent per browser session on
 * the production host. Anyone reading the bundle can find the key, so the count is
 * private only in the sense that the site never displays it.
 */

export interface ViewCounterConfig {
  endpoint: string;
  namespace: string;
  key: string;
}

/** `?viewcount=off` excludes the current browser from counting (persisted); `?viewcount=on` re-enables it. */
export const OPT_OUT_PARAM = "viewcount";
export const OPT_OUT_STORAGE_KEY = "viewcount:off";
export const SESSION_STORAGE_KEY = "viewcount:counted";

const SEGMENT = /^[A-Za-z0-9_.-]{3,64}$/;

export function isValidConfig(config: ViewCounterConfig): boolean {
  return SEGMENT.test(config.namespace) && SEGMENT.test(config.key) && /^https:\/\//.test(config.endpoint);
}

function url(config: ViewCounterConfig, action: "hit" | "get") {
  const base = config.endpoint.replace(/\/+$/, "");
  return `${base}/${action}/${encodeURIComponent(config.namespace)}/${encodeURIComponent(config.key)}`;
}

export const hitUrl = (config: ViewCounterConfig) => url(config, "hit");
export const readUrl = (config: ViewCounterConfig) => url(config, "get");
export const badgeUrl = (config: ViewCounterConfig) => `${url(config, "get")}/shield?text=views`;

/** Returns the opt-out state requested via the query string, or null when the param is absent/unknown. */
export function parseOptOut(search: string): boolean | null {
  const value = new URLSearchParams(search).get(OPT_OUT_PARAM);
  if (value === "off") return true;
  if (value === "on") return false;
  return null;
}

export interface CountContext {
  hostname: string;
  productionHostname: string;
  isAutomated: boolean;
  optedOut: boolean;
  alreadyCounted: boolean;
}

/** Counts only real sessions on the canonical host, so local runs, previews and bots are excluded. */
export function shouldCount(ctx: CountContext): boolean {
  return (
    ctx.hostname === ctx.productionHostname && !ctx.isAutomated && !ctx.optedOut && !ctx.alreadyCounted
  );
}
