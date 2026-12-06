import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/art-gallery";
import { ShopButton } from "@/components/site-shell";
import { PAYHIP_STORE_URL, pageHead } from "@/lib/art-content";

export const Route = createFileRoute("/shop")({
  head: () =>
    pageHead(
      "Shop",
      "AVP digital editions, wallpapers and posters are sold through the official Art Visionary Pixel store on Payhip.",
    ),
  component: Shop,
});

function Shop() {
  return (
    <main className="inner-page">
      <PageIntro eyebrow="The official store" title="Our store lives on Payhip.">
        Digital editions, wallpaper packs and printable posters are sold exclusively through the
        AVP store on Payhip. Purchases, payments and downloads all happen there.
      </PageIntro>
      <div className="flex flex-col items-start gap-4">
        {PAYHIP_STORE_URL ? (
          <>
            <ShopButton />
            <p className="text-sm text-muted-foreground">Opens the Payhip store in a new tab.</p>
          </>
        ) : null}
        <Link to="/collections" className="editorial-link mt-4">
          Browse the collections
        </Link>
      </div>
    </main>
  );
}
