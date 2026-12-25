import { beforeEach, describe, expect, it, vi } from "vitest";
import { saveConsent } from "@/lib/cookieConsent";

const calls = () => (window.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>));
/** Was bei Google als Seitenaufruf ankommt: config mit send_page_view und page_view-Events. */
const pageViews = () =>
  calls().filter(
    ([command, name, params]) =>
      (command === "config" && (params as { send_page_view?: boolean }).send_page_view !== false) ||
      (command === "event" && name === "page_view"),
  );

describe("analytics", () => {
  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
    sessionStorage.clear();
    document.head.innerHTML = "";
    window.dataLayer = [];
    window.gtag = undefined;
  });

  it("sends exactly one page view for a returning visitor with consent", async () => {
    saveConsent({ analytics: true });
    const { initAnalyticsFromStoredConsent } = await import("@/lib/analytics");
    initAnalyticsFromStoredConsent();
    expect(pageViews()).toHaveLength(1);
  });

  it("sends exactly one page view when the visitor accepts", async () => {
    const { applyAnalyticsConsent } = await import("@/lib/analytics");
    saveConsent({ analytics: true });
    applyAnalyticsConsent(true);
    expect(pageViews()).toHaveLength(1);
  });

  it("loads nothing from Google without consent", async () => {
    saveConsent({ analytics: false });
    const { initAnalyticsFromStoredConsent } = await import("@/lib/analytics");
    initAnalyticsFromStoredConsent();
    expect(pageViews()).toHaveLength(0);
    expect(document.querySelector("script[data-moonli-gtag]")).toBeNull();
  });
});
