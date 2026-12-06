import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Share2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/art-gallery";
import { sacredImage, pageHead } from "@/lib/art-content";
export const Route = createFileRoute("/artwork/sacred-language-of-the-hands")({
  head: () =>
    pageHead(
      "The Sacred Language of the Hands",
      "An original cosmic symbolism study by Art Visionary Pixel exploring power, energy, harmony, healing, intuition, awareness, dimension, creation and the absolute.",
      sacredImage,
    ),
  component: Exhibition,
});
function Exhibition() {
  const [shared, setShared] = useState(false);
  const [error, setError] = useState("");
  async function share() {
    try {
      const url = window.location.href;
      if (navigator.share)
        await navigator.share({
          title: "The Sacred Language of the Hands — Art Visionary Pixel",
          url,
        });
      else await navigator.clipboard.writeText(url);
      setShared(true);
    } catch (e) {
      if (e instanceof Error && e.name !== "AbortError")
        setError("Sharing is unavailable in this browser. Copy the page address to share.");
    }
  }
  return (
    <main className="inner-page">
      <Link to="/collections" className="editorial-link mb-8">
        <ArrowLeft className="size-4" /> Back to the collection
      </Link>
      <PageIntro
        eyebrow="The original exhibition · Art Visionary Pixel"
        title="The Sacred Language of the Hands."
      >
        A cosmic symbolism study. Nine gestures. A quiet dialogue between the human and the
        infinite.
      </PageIntro>
      <div className="border border-border bg-secondary p-5 md:p-12 flex justify-center">
        <img
          src={sacredImage}
          alt="The Sacred Language of the Hands: the complete original artwork with nine symbolic gestures and embedded lettering"
          className="w-full max-w-[768px] h-auto"
        />
      </div>
      <div className="spotlight mt-14">
        <h2 className="font-display text-5xl">
          The universe,
          <br />
          <em>held in our hands.</em>
        </h2>
        <div>
          <p className="body-copy">
            Power, energy and harmony begin the journey. Healing, intuition and awareness turn it
            inward. Dimension, creation and the absolute invite us to consider what lies beyond.
          </p>
          <p className="body-copy mt-5">
            Through celestial geometry, skeletal gestures and cosmic symbolism, this work explores
            the hands as vessels of intention: instruments that shape, protect, perceive and create.
          </p>
          <p className="art-meta mt-7 mb-6">ARTIST · ART VISIONARY PIXEL</p>
          <Button variant="editorialOutline" onClick={share}>
            {shared ? <Check /> : <Share2 />}
            {shared ? "Shared / link copied" : "Share the exhibition"}
          </Button>
          {error && (
            <p role="status" className="text-sm text-muted-foreground mt-4">
              {error}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
