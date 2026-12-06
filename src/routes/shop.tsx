import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/art-gallery";
import { collections, pageHead } from "@/lib/art-content";
export const Route = createFileRoute("/shop")({
  head: () =>
    pageHead(
      "The Digital Art Store",
      "Browse AVP digital wallpaper packs, fantasy art, printable posters and exclusive digital collections.",
    ),
  component: Shop,
});
function Shop() {
  const [category, setCategory] = useState("All");
  const products = collections.filter((c) => category === "All" || c.category === category);
  return (
    <main className="inner-page">
      <PageIntro eyebrow="The collector's edit" title="Art for your world.">
        Digital editions, expressive wallpapers and collectible visual worlds. The store is
        preparing to open.
      </PageIntro>
      <div className="filter-bar">
        {["All", ...collections.map((c) => c.category)].map((c) => (
          <Button
            key={c}
            variant="filter"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {c}
          </Button>
        ))}
      </div>
      <div className="product-grid">
        {products.map((c) => (
          <Link key={c.slug} to="/shop/$slug" params={{ slug: c.slug }} className="art-card">
            <div className="art-frame">
              <img src={c.image} alt={c.title} loading="lazy" width="512" height="512" />
            </div>
            <h2 className="product-title">{c.title}</h2>
            <div className="flex justify-between gap-3">
              <span className="art-meta">{c.category.toUpperCase()}</span>
              <ArrowUpRight className="size-4 text-primary shrink-0" />
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Price to be announced · Coming soon
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
