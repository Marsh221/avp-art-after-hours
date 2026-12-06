import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/art-gallery";
import { pageHead, services } from "@/lib/art-content";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Start a Conversation",
      "Tell Art Visionary Pixel about your creative project, brand visuals or artwork enquiry.",
    ),
  component: Contact,
});
function Contact() {
  const [prepared, setPrepared] = useState(false);
  function prepare(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const content = `AVP PROJECT ENQUIRY\nTo: art.visionaryy@gmail.com\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nProject: ${data.get("service")}\n\n${data.get("message")}\n`;
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "avp-project-enquiry.txt";
    a.click();
    URL.revokeObjectURL(url);
    setPrepared(true);
  }
  return (
    <main className="inner-page">
      <div className="contact-grid">
        <div>
          <PageIntro eyebrow="Start a conversation" title="Let's make something extraordinary.">
            Tell us about your vision. A new world, a distinctive brand, or an idea that doesn't
            quite fit a box—we'd love to hear it.
          </PageIntro>
          <div className="border-t border-border pt-7">
            <span className="art-meta">PROJECT ENQUIRIES</span>
            <p className="mt-4 break-all">
              <a className="text-primary underline underline-offset-4" href="mailto:art.visionaryy@gmail.com">
                art.visionaryy@gmail.com
              </a>
            </p>
            <p className="body-copy mt-4">
              Email the studio directly, or download your project enquiry and send it to the
              address above. Downloading a draft does not send it.
            </p>
          </div>
        </div>
        <form className="enquiry-form" onSubmit={prepare}>
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" autoComplete="name" required placeholder="Full name" />
          </div>
          <div className="field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
            />
          </div>
          <div className="field">
            <label htmlFor="service">What do you have in mind?</label>
            <select id="service" name="service" required>
              <option value="">Select a project type</option>
              {services.map((s) => (
                <option key={s}>{s}</option>
              ))}
              <option>Artwork / collector enquiry</option>
              <option>Other creative project</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="message">Your project</label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              placeholder="Your idea, goals, timeline, and anything else you'd like to share."
            />
          </div>
          <Button variant="editorial" type="submit">
            Download enquiry <Download />
          </Button>
          {prepared ? (
            <p role="status" className="text-primary text-sm">
              Your enquiry has been downloaded. It has not been sent to the studio.
            </p>
          ) : (
            <p className="art-meta">ENQUIRY DRAFT ONLY · NO MESSAGE IS SENT</p>
          )}
          <div className="flex items-center gap-2 text-muted-foreground text-xs">
            <ArrowUpRight className="size-3" /> Independent studio. Open to extraordinary ideas.
          </div>
        </form>
      </div>
    </main>
  );
}
