import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { collections, pageHead, checkoutAvailable } from "@/lib/art-content";
export const Route = createFileRoute("/shop_/$slug")({
  loader: ({ params }) => {
    const c = collections.find((c) => c.slug === params.slug);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData: c }) =>
    pageHead(
      c?.title ?? "Artwork unavailable",
      c?.description ?? "Browse the AVP digital art store.",
      c?.image,
    ),
  component: Product,
});
function Product() {
  const c = Route.useLoaderData();
  return (
    <main className="inner-page">
      <Link to="/shop" className="editorial-link mb-9">
        <ArrowLeft className="size-4" /> Back to the store
      </Link>
      <div className="detail-grid">
        <img src={c.image} alt={c.title} className="detail-art" />
        <div>
          <div className="eyebrow">{c.category}</div>
          <h1>{c.title}</h1>
          <p className="body-copy">
            {c.description} A selected AVP studio concept, presented here as a preview of the
            upcoming digital collection.
          </p>
          <dl className="specs">
            <div>
              <dt>ARTIST</dt>
              <dd>Art Visionary Pixel</dd>
            </div>
            <div>
              <dt>EDITION</dt>
              <dd>To be announced</dd>
            </div>
            <div>
              <dt>FORMAT & RESOLUTION</dt>
              <dd>Final files to be confirmed</dd>
            </div>
            <div>
              <dt>LICENCE</dt>
              <dd>Terms available at launch</dd>
            </div>
          </dl>
          <p className="font-display text-3xl mb-5">Price to be announced</p>
          <Button variant="editorial" disabled={!checkoutAvailable} className="w-full">
            <LockKeyhole /> Purchase unavailable
          </Button>
          <p className="text-xs text-muted-foreground mt-4 leading-6">
            Purchases are not yet available. No payment will be collected.
          </p>
          <Link to="/contact" className="editorial-link mt-7">
            Enquire about this artwork <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
