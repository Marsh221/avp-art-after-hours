import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PageIntro, CollectionGrid } from "@/components/art-gallery";
import { collections, pageHead, sacredImage } from "@/lib/art-content";
const filters = [
  "All projects",
  "Artwork galleries",
  "Advertising & promotional",
  "Social media creatives",
  "Commercial projects",
];
export const Route = createFileRoute("/explore")({
  head: () =>
    pageHead(
      "Explore the Portfolio",
      "Explore original artwork, visual experiments and the creative portfolio of Art Visionary Pixel.",
    ),
  component: Explore,
});
function Explore() {
  const [filter, setFilter] = useState("All projects");
  return (
    <main className="inner-page">
      <PageIntro eyebrow="The selected portfolio" title="A universe of ideas.">
        Original art. Visual experiments. New ways of seeing.
      </PageIntro>
      <div className="filter-bar">
        {filters.map((f) => (
          <Button key={f} variant="filter" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </Button>
        ))}
      </div>
      {filter === "All projects" || filter === "Artwork galleries" ? (
        <>
          <Link to="/artwork/sacred-language-of-the-hands" className="art-card mb-12 block">
            <div className="flex gap-8 items-center border-b border-border pb-8 flex-wrap">
              <img
                src={sacredImage}
                alt="The Sacred Language of the Hands"
                className="h-64 w-auto"
              />
              <div>
                <span className="eyebrow">Original exhibition</span>
                <h2 className="font-display text-4xl mt-5">The Sacred Language of the Hands</h2>
                <p className="art-meta mt-4">ART VISIONARY PIXEL · COSMIC SYMBOLISM STUDY</p>
              </div>
            </div>
          </Link>
          <CollectionGrid />
        </>
      ) : (
        <div className="py-16 border-y border-border">
          <h2 className="font-display text-4xl mb-4">The next chapter is taking shape.</h2>
          <p className="body-copy">
            Selected {filter.toLowerCase()} will be presented here as they become available.
          </p>
          <Link to="/contact" className="editorial-link mt-6">
            Discuss a project
          </Link>
        </div>
      )}
      <p className="art-meta mt-10">
        {filter === "All projects" || filter === "Artwork galleries"
          ? `${collections.length + 1} SELECTED WORKS`
          : "NO PUBLISHED PROJECTS IN THIS CATEGORY"}
      </p>
    </main>
  );
}
