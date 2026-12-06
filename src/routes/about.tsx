import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/art-gallery";
import { heroImage, pageHead } from "@/lib/art-content";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "Inside AVP",
      "Meet Art Visionary Pixel, an independent studio at the intersection of technology, imagination and visual storytelling.",
      heroImage,
    ),
  component: About,
});
function About() {
  return (
    <main className="inner-page">
      <PageIntro eyebrow="Art Visionary Pixel" title="Independent spirit. Infinite imagination." />
      <div className="detail-grid">
        <img
          src={heroImage}
          alt="The Phoenix Ascending, an AVP studio concept"
          className="detail-art"
        />
        <div>
          <h2 className="font-display text-4xl mb-6">A different way of seeing.</h2>
          <p className="body-copy">
            Art Visionary Pixel is an independent digital art house and creative studio exploring
            the intersection of technology, imagination and visual storytelling.
          </p>
          <p className="body-copy mt-5">
            Our practice moves between expressive digital art and intentional commercial design.
            From mythical worlds and cosmic studies to distinctive brand visuals, each work begins
            with a question: what else is possible?
          </p>
          <p className="body-copy mt-5">
            We believe technology is a medium, not the message. The vision, the story and the human
            connection come first.
          </p>
          <Link to="/contact" className="editorial-link mt-8">
            Create with AVP <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
