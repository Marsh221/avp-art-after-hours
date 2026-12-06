import { describe, it, expect } from "vitest";
import { checkoutAvailable, sacredImage, PAYHIP_STORE_URL } from "@/lib/art-content";
import original from "@/assets/sacred-hands.png.asset.json";
describe("AVP launch safeguards", () => {
  it("does not enable purchases before a payment provider is connected", () => {
    expect(checkoutAvailable).toBe(false);
  });
  it("only links to a real https Payhip store, or none", () => {
    expect(PAYHIP_STORE_URL === "" || PAYHIP_STORE_URL.startsWith("https://")).toBe(true);
  });
  it("uses the exact supplied original for the sacred hands exhibition", () => {
    expect(sacredImage).toBe(original.url);
    expect(original.original_filename).toBe("sacred-language-of-hands.png");
    expect(original.content_type).toBe("image/png");
  });
});
