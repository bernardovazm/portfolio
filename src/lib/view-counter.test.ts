import { describe, expect, it } from "vitest";
import config from "@/config/view-counter.json";
import { badgeUrl, hitUrl, isValidConfig, parseOptOut, readUrl, shouldCount } from "./view-counter";

describe("view counter config", () => {
  it("ships a valid configuration", () => {
    expect(isValidConfig(config)).toBe(true);
  });

  it("rejects segments the API would refuse", () => {
    expect(isValidConfig({ ...config, key: "ab" })).toBe(false);
    expect(isValidConfig({ ...config, namespace: "has space" })).toBe(false);
    expect(isValidConfig({ ...config, endpoint: "http://insecure.example" })).toBe(false);
  });

  it("builds hit, read and badge URLs", () => {
    const cfg = { endpoint: "https://api.example/", namespace: "site.example", key: "views" };
    expect(hitUrl(cfg)).toBe("https://api.example/hit/site.example/views");
    expect(readUrl(cfg)).toBe("https://api.example/get/site.example/views");
    expect(badgeUrl(cfg)).toBe("https://api.example/get/site.example/views/shield?text=views");
  });
});

describe("parseOptOut", () => {
  it.each([
    ["?viewcount=off", true],
    ["?viewcount=on", false],
    ["?viewcount=maybe", null],
    ["", null],
  ])("%s → %s", (search, expected) => {
    expect(parseOptOut(search)).toBe(expected);
  });
});

describe("shouldCount", () => {
  const base = {
    hostname: "bernardovazm.vercel.app",
    productionHostname: "bernardovazm.vercel.app",
    isAutomated: false,
    optedOut: false,
    alreadyCounted: false,
  };

  it("counts a fresh human session on the production host", () => {
    expect(shouldCount(base)).toBe(true);
  });

  it.each([
    ["localhost", { hostname: "localhost" }],
    ["preview deployments", { hostname: "portfolio-git-branch-bernardovazm.vercel.app" }],
    ["automated browsers", { isAutomated: true }],
    ["opted-out browsers", { optedOut: true }],
    ["repeat views in a session", { alreadyCounted: true }],
  ])("skips %s", (_, override) => {
    expect(shouldCount({ ...base, ...override })).toBe(false);
  });
});
