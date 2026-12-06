import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { render, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SHOP_LABEL } from "@/components/site-shell";
import { checkoutAvailable, PAYHIP_STORE_URL, sacredImage } from "@/lib/art-content";
import { routeTree } from "@/routeTree.gen";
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

describe("Shop navigation", () => {
  it("labels the shop CTA exactly Shop", () => {
    expect(SHOP_LABEL).toBe("Shop");
  });

  it("keeps an enabled Shop link in the main navigation, free of availability wording", async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/shop"] }),
      context: { queryClient: new QueryClient() },
    });
    await router.load();

    render(<RouterProvider router={router} />);

    const header = document.querySelector("header");
    expect(header).not.toBeNull();

    const shop = within(header as HTMLElement).getByRole("link", { name: SHOP_LABEL });
    expect(shop.getAttribute("href")).toBe(PAYHIP_STORE_URL || "/shop");
    expect(shop.hasAttribute("disabled")).toBe(false);
    expect(shop.getAttribute("aria-disabled")).not.toBe("true");
    expect(document.body.textContent).not.toMatch(/soon/i);
  });
});
