import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CollectionGrid } from "@/components/art-gallery";
import { heroImage, sacredImage, services, pageHead } from "@/lib/art-content";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Imagination Without Boundaries",
      "Discover Art Visionary Pixel: an independent digital art house, curated collections and avant-garde creative studio.",
      heroImage,
    ),
  component: Index,
});
function Index() {
  return (
    <main>
      <section className="hero">
        <img
          className="hero-art"
          src={heroImage}
          alt="An ancient golden gateway glowing against a mysterious dark landscape"
          fetchPriority="high"
        />
        <div className="hero-content reveal">
          <div className="eyebrow">Independent digital art house & creative studio</div>
          <h1>
            Imagination
            <br />
            Without
            <br />
            <em>Boundaries.</em>
          </h1>
          <p className="hero-copy">
            Digital art, visual storytelling and creative
            <br className="hidden sm:block" /> experiences beyond the ordinary.
          </p>
          <div className="hero-actions">
            <Button variant="editorial" asChild>
              <Link to="/collections">
                Explore the collection <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="editorialOutline" asChild>
              <Link to="/contact">
                Work with us <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <a href="#curated" className="hero-scroll">
          <ArrowDown className="size-3" /> SCROLL TO DISCOVER
        </a>
        <div className="hero-caption">
          THE PHOENIX ASCENDING
          <br />A STUDY IN REBIRTH & POSSIBILITY · AVP
        </div>
      </section>
      <section className="section" id="curated">
        <div className="section-top">
          <div>
            <div className="eyebrow">Curated worlds. Limitless possibilities.</div>
            <h2>Art beyond the ordinary.</h2>
          </div>
          <Link to="/collections" className="editorial-link">
            View all collections <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <CollectionGrid />
      </section>
      <section className="section section-muted spotlight">
        <Link to="/artwork/sacred-language-of-the-hands" className="block">
          <img
            src={sacredImage}
            alt="The Sacred Language of the Hands — original artwork by Art Visionary Pixel"
            className="w-full max-h-[600px] object-contain"
            loading="lazy"
          />
        </Link>
        <div>
          <div className="eyebrow">The featured exhibition · 001</div>
          <h2>
            The Sacred Language
            <br />
            <em>of the Hands.</em>
          </h2>
          <p>
            Nine gestures. Infinite meanings. A cosmic symbolism study exploring the invisible
            connection between our hands, our consciousness, and the universe.
          </p>
          <div className="art-meta mt-6 mb-8">ARTIST · ART VISIONARY PIXEL</div>
          <Link to="/artwork/sacred-language-of-the-hands" className="editorial-link">
            Enter the exhibition <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>
      <section className="section spotlight">
        <div>
          <div className="eyebrow">The creative studio</div>
          <h2>
            Your vision.
            <br />
            <em>Our imagination.</em>
          </h2>
          <p>
            We turn bold ideas into distinctive visual experiences. Artful thinking. Intentional
            design. New possibilities for brands and storytellers.
          </p>
          <Link to="/services" className="editorial-link mt-8">
            Discover our services <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div>
          {services.map((s, i) => (
            <Link to="/contact" key={s} className="service-row">
              <span className="art-meta">0{i + 1}</span>
              <h3>{s}</h3>
              <Plus className="size-4" />
            </Link>
          ))}
        </div>
      </section>
      <section className="section section-muted">
        <div className="eyebrow">Independent by nature</div>
        <div className="spotlight mt-6">
          <h2>
            Art. Technology.
            <br />
            <em>A different perspective.</em>
          </h2>
          <div>
            <p className="body-copy">
              Art Visionary Pixel is an independent creative studio exploring the intersection of
              technology, imagination and visual storytelling. We create worlds to get lost in—and
              work that stays with you.
            </p>
            <Link to="/about" className="editorial-link mt-7">
              Inside AVP <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="eyebrow">Let's create something extraordinary</div>
        <h2>
          Have an idea?
          <br />
          <em>Let's bring it to life.</em>
        </h2>
        <Button variant="editorial" asChild>
          <Link to="/contact">
            Start a conversation <ArrowUpRight />
          </Link>
        </Button>
      </section>
    </main>
  );
}
