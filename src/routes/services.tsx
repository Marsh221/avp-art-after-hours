import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/art-gallery";
import { services, pageHead } from "@/lib/art-content";
export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Creative Services",
      "AI-assisted visual creation, graphic design, illustrations, brand visuals and campaign design by AVP.",
    ),
  component: Services,
});
const descriptions = [
  "Imaginative visual worlds shaped with emerging tools and a deliberate artistic eye.",
  "Distinctive design that makes your message feel as compelling as it looks.",
  "A coherent visual presence, from a single story to a complete content series.",
  "Expressive, detailed illustration for digital experiences, print and storytelling.",
  "A visual language that captures the character and ambition of your brand.",
  "Concept-led creative direction that connects every touchpoint of your campaign.",
];
function Services() {
  return (
    <main className="inner-page">
      <PageIntro eyebrow="The creative studio" title="Bold ideas. Artfully realised.">
        We collaborate with brands, art directors and independent visionaries to make the
        extraordinary visible.
      </PageIntro>
      {services.map((s, i) => (
        <div key={s} className="service-row">
          <span className="art-meta">0{i + 1}</span>
          <div>
            <h3>{s}</h3>
            <p className="body-copy mt-3 max-w-2xl">{descriptions[i]}</p>
          </div>
          <Link to="/contact" aria-label={`Enquire about ${s}`}>
            <ArrowUpRight className="size-5" />
          </Link>
        </div>
      ))}
      <Link to="/contact" className="editorial-link mt-10">
        Tell us what you have in mind <ArrowUpRight className="size-4" />
      </Link>
    </main>
  );
}
