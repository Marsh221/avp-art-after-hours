import { createFileRoute } from "@tanstack/react-router";
import { CollectionGrid, PageIntro } from "@/components/art-gallery";
import { pageHead } from "@/lib/art-content";
export const Route = createFileRoute("/collections")({
  head: () =>
    pageHead(
      "Art Collections",
      "Explore six curated digital art worlds, from dark fantasy to cosmic and surreal art.",
    ),
  component: Collections,
});
function Collections() {
  return (
    <main className="inner-page">
      <PageIntro eyebrow="The AVP collections" title="Worlds worth getting lost in.">
        Six perspectives. One boundless imagination. Explore our curated visual worlds.
      </PageIntro>
      <CollectionGrid />
    </main>
  );
}
