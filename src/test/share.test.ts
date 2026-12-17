import { describe, expect, it } from "vitest";

import { getDua } from "@/data/duas";
import { publicOrigin, shareText, whatsappUrl } from "@/lib/share";

describe("sharing a dua on WhatsApp", () => {
  const dua = getDua("umrah-yemeni-corner");

  it("sends the title, the Arabic, the source and a link to that dua", () => {
    const text = shareText(dua, { lang: "en", translations: ["en"] });
    expect(text).toContain("*Between the Yemeni Corner and the Black Stone*");
    expect(text).toContain(dua.arabic.join("\n"));
    expect(text).toContain("Quran 2:201");
    expect(text).toContain("/?dua=umrah-yemeni-corner");
  });

  it("includes only the translations that are switched on", () => {
    const text = shareText(dua, { lang: "en", translations: ["ur"] });
    expect(text).toContain(dua.translations.ur);
    expect(text).not.toContain(dua.translations.en);
    expect(text).not.toContain(dua.translations.fr);
  });

  it("opens WhatsApp with the whole message", () => {
    const text = shareText(dua, { lang: "fr", translations: ["fr"] });
    const url = new URL(whatsappUrl(text));
    expect(url.origin + url.pathname).toBe("https://wa.me/");
    expect(url.searchParams.get("text")).toBe(text);
  });

  it("never links to a preview or a local copy", () => {
    expect(publicOrigin({ origin: "http://localhost:8080", hostname: "localhost" })).toBe(
      "https://journey-dua-echoes.lovable.app",
    );
    expect(
      publicOrigin({
        origin: "https://id-preview--x.lovable.app",
        hostname: "id-preview--x.lovable.app",
      }),
    ).toBe("https://journey-dua-echoes.lovable.app");
    expect(
      publicOrigin({ origin: "https://dua.nurulquran.com", hostname: "dua.nurulquran.com" }),
    ).toBe("https://dua.nurulquran.com");
  });
});
